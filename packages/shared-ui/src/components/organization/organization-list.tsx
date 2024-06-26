import { Organization } from "@adagn/ui-service";
import Link from "next/link";
import React from "react";

type Props = {
  orgs: Organization[];
};

export const OrganizationList: React.FC<Props> = ({ orgs }) => (
  <div className="flex flex-col gap-2">
    {orgs.map((org) => (
      <Link
        href={`/organization/${org.id}`}
        key={org.id}
        className="text-orange-500 underline"
      >
        {org.name}
      </Link>
    ))}
  </div>
);
