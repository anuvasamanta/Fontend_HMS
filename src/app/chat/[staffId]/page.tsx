"use client";

import { useParams } from "next/navigation";

import { useAuth } from "@/hook/authContext";
import ChatBox from "@/components/assistForm";


export default function Page() {
  const params = useParams();
  const staffId = params?.staffId as string;

  const { user } = useAuth();
  const patientId = user?.id;

  if (!patientId) return <div>Please login</div>;

  return <ChatBox patientId={patientId} staffId={staffId} />;
}
