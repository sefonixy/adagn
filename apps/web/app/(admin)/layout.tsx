"use client";
import {AdminPanelLayout} from '@adagn/shared-ui';

export default function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return <AdminPanelLayout>{children}</AdminPanelLayout>;
}
