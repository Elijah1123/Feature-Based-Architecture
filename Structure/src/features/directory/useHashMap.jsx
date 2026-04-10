import { useState } from 'react';

/**
 * Custom hook to manage a simple Hash Map state.
 * Returns the map object, an array of keys, and a put function.
 */
export function useHashMap() {
  // Initialize with a default value to prevent an empty UI on first load
  const [map, setMap] = useState({ "ID-1": "Elijah" });

  // Function to add or update a key-value pair
  const put = (k, v) => {
    setMap(prevMap => ({ 
      ...prevMap, 
      [k]: v 
    }));
  };

  // Derive keys directly from state to ensure they stay in sync
  const keys = Object.keys(map);

  return { 
    map, 
    keys, 
    put 
  };
}

// Adding a default export ensures compatibility with "import useHashMap from '...'"
export default useHashMap;