import { BasicResponse } from "../../../../../apps/web/app/api/common/types";
import { Organization } from "./types";

const BASE_URL = "http://localhost:3000/api";

export const fetchOrganization = async () => {
  const response = await fetch(`${BASE_URL}/organizations`);

  if (response.ok) {
    const data: BasicResponse<Organization[]> = await response.json();

    return data;
  }

  throw new Error("Failed to fetch data.");
};

export const fetchOrganizationById = async (orgId: string) => {
  const response = await fetch(`${BASE_URL}/organization/${orgId}`);

  if (response.ok) {
    const data: BasicResponse<Organization> = await response.json();

    return data;
  }

  throw new Error("Failed to fetch data.");
};
