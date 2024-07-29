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



export const useOrganization = (orgId: string) =>
  useQuery({
    queryKey: [QueryKeys.ORGANIZATION, orgId],
    queryFn: () => fetchOrganizationById(orgId),
  });

