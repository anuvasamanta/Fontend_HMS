export interface User {
  name: string;
  email: string;
  phone: string;
  location: string;
  password: string;
}

export interface Doctor {
  _id: string; // Doctor collection _id
  name: string;
  email: string;
  phone: string;
  profile?: string;
  qualification?: string;
  experience?: number;
  timing?: string;
  language?: string;
  specialization?: string;
  department?: string;
  
}

export interface IAppointment {
  _id: string;
  name: string;
  age: number;
  email: string;

  paymentStatus: "pending" | "paid" | "failed";
  appointmentStatus: "booked" | "completed" | "cancelled";

  patient: string; // ObjectId (string)

  doctor: {
    _id: string;
    name: string;
    specialization: string;
  };

  slot: string | null;
  reason: string | null;

  cancelledBy: string | null;
  cancelReason: string | null;

  rating: number | null;
  feedback: string | null;
  feedbackDate: string | null;

  prescription: {
    fileUrl: string | null;
    uploadedAt: string | null;
    notes: string | null;
  };

  createdAt: string;
  updatedAt: string;
}

export interface DepartmentDoctor {
  doctorId: string;
  mainId: string;
  name: string;
  email: string;
  phone: string;
  specialization: string;
  qualification: string;
  experience: number;
  language: string;
  location: string;
  hospitalName: string;
  timing: string;
  profile: string;
}

export interface DepartmentData {
  _id: string; // same as department name
  department: string; // "Orthopedics"
  doctors: DepartmentDoctor[];
}

export interface SpecializationData {
  [key: string]: string | undefined;
  specialization?: string;
}
