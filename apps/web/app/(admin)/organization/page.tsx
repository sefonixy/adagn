"use client"
import Link from "next/link";

import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator, ContentLayout } from "@adagn/shared-ui";
import {Organizations } from "@adagn/shared-ui/components/organization";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { prefetchOrganizations } from "@adagn/ui-service";

export default function PostsPage() {
  return (
    <ContentLayout title="All Posts">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/dashboard">Dashboard</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage> Organizations </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      <OrganizationPageContent />
    </ContentLayout>
  );
}


const OrganizationPageContent =  async () => {

  const queryClient = new QueryClient();

  await prefetchOrganizations(queryClient);
  return (


<HydrationBoundary state={dehydrate(queryClient)}>
    <Organizations />
</HydrationBoundary>
  );
}
