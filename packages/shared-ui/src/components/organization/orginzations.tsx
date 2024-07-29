"use client";

import { useOrganizations } from "@adagn/ui-service";
import React from "react";
import { OrganizationList } from "./organization-list";


export const Organizations: React.FC = () => {
  const { data: organizations, isLoading } = useOrganizations();


  if (isLoading) {
    return (
      <div className="flex flex-1 items-center justify-center gap-2">
        Loading ...
      </div>
    );
  }

  return (
    <main className="flex flex-1 items-center justify-center gap-2">
      <OrganizationList orgs={organizations?.data ?? []} />
    </main>
  );
};



