import { useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';

import { updateProfile } from '../../../../api/profile/profile';
import { profileQuery } from '../../../../api/queries';
import { useReaderId } from '../../../../hooks/useReader';

/**
 * Gets the function that turns Beyond the map on or off for the signed-in reader.
 * The app follows the change at once; if it can't be saved, the setting goes back to what it was.
 * @returns A function that saves the setting and resolves to null, or to the problem if it wasn't saved.
 */
export const useSaveShowWorlds = () => {
  const readerId = useReaderId();
  const queryClient = useQueryClient();

  return useCallback(
    async (showWorlds: boolean) => {
      const { queryKey } = profileQuery(readerId);
      const was = queryClient.getQueryData(queryKey);

      queryClient.setQueryData(
        queryKey,
        (profile) => profile && { ...profile, showWorlds }
      );

      const problem = await updateProfile(readerId, { showWorlds });

      if (problem) queryClient.setQueryData(queryKey, was);

      return problem;
    },
    [queryClient, readerId]
  );
};
