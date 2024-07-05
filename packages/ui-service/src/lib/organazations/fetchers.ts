import { BasicResponse } from "../../../../../apps/web/app/api/common/types";
import { Organization } from "./types";

const BASE_URL = "http://localhost:3000/api";

export const fetchOrganization = async () => {
  /* const response = await fetch(`${BASE_URL}/organizations`);

  if (response.ok) {
    const data: BasicResponse<Organization[]> = {
      data: [
        {
          id: "1",
          name: "Organization 1",
          description: "Description 1",
          createdAt: "2021-08-01T00:00:00.000Z",
          updatedAt: "2021-08-01T00:00:00.000Z",
        },
      ]
    }

    return data;
  }

  throw new Error("Failed to fetch data."); */

  const data: BasicResponse<Organization[]> = {
    data: [
      {
        id: "1",
        name: "Organization 1",
        description: "Description 1",
        createdAt: "2021-08-01T00:00:00.000Z",
        updatedAt: "2021-08-01T00:00:00.000Z",
      },
    ]
  }

  return data;
};

export const fetchOrganizationById = async (orgId: string) => {
  const response = await fetch(`${BASE_URL}/organization/${orgId}`);

  if (response.ok) {
    const data: BasicResponse<Organization> = await response.json();

    return data;
  }

  throw new Error("Failed to fetch data.");
};
