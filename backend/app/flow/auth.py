import requests
from typing import Dict, Optional
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def create_api_key(base_url: str = "http://langflow:7860", name: str = "flow_auth_token") -> Dict:
    """
    Creates a new API key for authentication.
    
    Args:
        base_url: Base URL for the API (default: http://langflow:7860)
        name: Name of the API key (default: flow_auth_token)
    Returns:
        Dictionary containing the API key response
    """
    api_key_url = f"{base_url}/api/v1/api_key/"
    headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
    
    payload = {
        "name": name
    }
    try:
        response = requests.post(api_key_url, headers=headers, json=payload)
        response.raise_for_status()
        logger.info("API key created successfully")
        result = response.json()
        if isinstance(result, dict) and 'api_key' in result:
            return result['api_key']
        else:
            logger.error("Unexpected response format from API key creation")
            return ""
    except requests.RequestException as e:
        logger.error(f"Failed to create API key: {str(e)}")
        raise
