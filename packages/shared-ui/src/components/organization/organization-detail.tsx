"use client";


import { formatDate } from "@adagn/shared-ui/lib/utils";
import { useOrganization } from "@adagn/ui-service";
import React from "react";

type Props = {
  orgId: string;
};

export const OrganizationDetail: React.FC<Props> = ({ orgId }) => {
  const { data: organization, isLoading } = useOrganization(orgId);

  if (isLoading) {
    return <div>Loading ...</div>;
  }

  if (!organization) {
    return <div>Organization not found</div>;
  }

  return (
    <div className="flex flex-1 items-center justify-center">
      {organization.data.name} at {formatDate(organization.data.createdAt)}
    </div>
  );
};
