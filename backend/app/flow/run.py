from app.api.deps import get_db
from app.api.routes.comments import create_comment_db
import requests
from typing import List, Dict, Optional
import logging
import uuid
from app.editor.block import BlockList
from app.models import CommentCreate

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def run_all_flows(base_url: str = "http://langflow:7860", x_api_key: str = "", blocks: BlockList = None, leaf_id: uuid.UUID = None, current_user: Dict = None) -> None:
    """
    Fetches all flows and executes them sequentially.
    
    Args:
        base_url: Base URL for the API (default: http://langflow:7860)
        x_api_key: Authorization token for authenticated requests
        
    Returns:
        List of flow execution results
    """
    # Fetch flows
    flows_url = f"{base_url}/api/v1/flows/?remove_example_flows=true&page=1&size=10"
    headers = {
        'Accept': 'application/json',
        'X-API-Key': x_api_key
    }
    
    flows_response = requests.get(flows_url, headers=headers)
    flows_response.raise_for_status()  # Raise exception for non-200 status codes
    flows = flows_response.json()
    
    # Prepare headers for run requests
    run_headers = {
        'Content-Type': 'application/json'
    }
    if x_api_key:
        run_headers['X-API-Key'] = x_api_key

    
    if blocks:
        for block in blocks.blocks:
            logger.info(f"Running flow for block {block}")
            for flow in flows:
                flow_id = flow.get('id')
                if not flow_id:
                    continue

                # Find all BonsaiBlock nodes
                bonsai_components = []
                if 'data' in flow and 'nodes' in flow['data']:
                    bonsai_components = [
                        node['id'] for node in flow['data']['nodes']
                        if node.get('data', {}).get('type') == 'BonsaiBlock'
                    ]

                tweaks = {
                    component_id: {'block_content': block['content']}
                    for component_id in bonsai_components
                }

                # Run the flow
                run_url = f"{base_url}/api/v1/run/{flow_id}"
                payload = {
                    "stream": False,
                    "tweaks": tweaks
                }
                
                try:
                    run_response = requests.post(
                        run_url,
                        headers=run_headers,
                        json=payload
                    )
                    run_response.raise_for_status()
                    response_data = run_response.json()

                    message_text = response_data.get('outputs', [])[0].get('outputs', [])[0].get('results', {}).get('message', {}).get('text', str(response_data))
                    logger.info(f"Message text: {message_text}")

                    # Create comment for the result
                    if leaf_id:
                        logger.info(f"Creating comment for block {block['block_id']}")
                        comment = CommentCreate(
                            content=message_text,
                            block_id=block['block_id'],
                            leaf_id=leaf_id
                        )
                        session = next(get_db())
                        created_comment = create_comment_db(session, current_user['id'], comment)
                        logger.info(f"Created comment: {created_comment}")

                except requests.RequestException as e:
                    raise e


