"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { USERS_KEY } from "../constants/user.constants";
import { createUser, listUsers } from "../services/user.service";

export function useUsers() {
  return useQuery({
    queryKey: USERS_KEY,
    queryFn: ({ signal }) => listUsers(signal),
  });
}

export function useCreateUser() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: createUser,
    onSuccess: () => client.invalidateQueries({ queryKey: USERS_KEY }),
  });
}
