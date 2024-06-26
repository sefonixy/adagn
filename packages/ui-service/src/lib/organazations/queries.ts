import { QueryClient, useQuery } from "@tanstack/react-query";
import { fetchOrganization, fetchOrganizationById } from "./fetchers";

enum QueryKeys {
  ORGANIZATION = "organization",
}

export const useOrganizations = () =>
  useQuery({
    queryKey: [QueryKeys.ORGANIZATION],
    queryFn: fetchOrganization,
  });

export const prefetchOrganizations = async (queryClient: QueryClient) =>
  await queryClient.prefetchQuery({
    queryKey: [QueryKeys.ORGANIZATION],
    queryFn: fetchOrganization,
  });

export const useSingleOrganization = (orgId: string) =>
  useQuery({
    queryKey: [QueryKeys.ORGANIZATION, orgId],
    queryFn: () => fetchOrganizationById(orgId),
  });

export const prefetchSingleNews = async (
  queryClient: QueryClient,
  orgId: string,
) =>
  await queryClient.prefetchQuery({
    queryKey: [QueryKeys.ORGANIZATION, orgId],
    queryFn: () => fetchOrganizationById(orgId),
  });
