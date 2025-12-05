// "use client";
// import { createContext, useState, useEffect, useCallback, useContext } from "react";
// import Cookies from "js-cookie";
// import axios from "axios";
// import toast from "react-hot-toast";

// interface User {
//   _id?: string;
//   name: string;
//   email: string;
//   phone: string;
//   role: string;
//   location: string;
//   is_verified: boolean;
//   createdAt: string;
//   updatedAt: string;
//   age?:string
//   id?:string
// }

// interface Doctor {
//   name: string;
//   email: string;
//   phone: string;
//   profile: string;
//   qualification: string;
//   language: string;
//   timing: string;
//   experience: number;
//   specialization: string;
//   hospitalName: string;
//   location: string;
// }

// interface DepartmentDoctors {
//   [department: string]: Doctor[];
// }

// interface AuthContextType {
//   token: string | null;
//   user: User | null;
//   login: (token: string, user: User) => void;
//   logout: () => void;
//   departmentDoctors: DepartmentDoctors | null;
//   loading: boolean;
// }

// const AuthContext = createContext<AuthContextType>({
//   token: null,
//   user: null,
//   login: () => {},
//   logout: () => {},
//   departmentDoctors: null,
//   loading: false,
// });

// const AuthProvider = ({ children }: { children: React.ReactNode }) => {
//   const [token, setToken] = useState<string | null>(null);
//   const [user, setUser] = useState<User | null>(null);
//   const [departmentDoctors, setDepartmentDoctors] = useState<DepartmentDoctors | null>(null);
//   const [loading, setLoading] = useState<boolean>(false);

//   // fetch department wise doctors
//   const fetchDepartmentDoctors = useCallback(async () => {
//     setLoading(true);
//     try {
//       const response = await axios.get("http://localhost:8400/doctor/group-department");
//       console.log("doctors Department", response.data.doctor);
//       setDepartmentDoctors(response.data.doctor);
//     } catch (err) {
//       console.log("error fetching doctors", err);
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     const storedToken = Cookies.get("token");
//     const storedUser = localStorage.getItem("user");

//     if (storedToken && storedUser) {
//       setToken(storedToken);
//       setUser(JSON.parse(storedUser));
//     }
//     fetchDepartmentDoctors();
//   }, [fetchDepartmentDoctors]);

//   const login = (token: string, user: User) => {
//     setToken(token);
//     setUser(user);
//     Cookies.set("token", token, { expires: 1 });
//     localStorage.setItem("user", JSON.stringify(user));
//   };

//   const logout = () => {
//     setToken(null);
//     setUser(null);
//     Cookies.remove("token");
//     localStorage.removeItem("user");

//      toast.success("Logged out successfully!");
//   };

//   return (
//     <AuthContext.Provider 
//       value={{ 
//         token, 
//         user, 
//         login, 
//         logout, 
//         departmentDoctors, 
//         loading 
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// // Add this custom hook at the end
// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (context === undefined) {
//     throw new Error('useAuth must be used within an AuthProvider');
//   }
//   return context;
// };

// export { AuthContext, AuthProvider };

"use client";

import { createContext, useState, useEffect, useCallback, useContext } from "react";
import Cookies from "js-cookie";
import axios from "axios";
import toast from "react-hot-toast";

interface User {
  _id?: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  location: string;
  is_verified: boolean;
  createdAt: string;
  updatedAt: string;
  age?: string;
  id?: string;
}

interface Doctor {
  name: string;
  email: string;
  phone: string;
  profile: string;
  qualification: string;
  language: string;
  timing: string;
  experience: number;
  specialization: string;
  hospitalName: string;
  location: string;
}

interface DepartmentDoctors {
  [department: string]: Doctor[];
}

interface AuthContextType {
  token: string | null;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  departmentDoctors: DepartmentDoctors | null;
  loading: boolean;   // NEW
  loadingDoctors: boolean;
}

const AuthContext = createContext<AuthContextType>({
  token: null,
  user: null,
  login: () => {},
  logout: () => {},
  departmentDoctors: null,
  loading: true,
  loadingDoctors: false,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [departmentDoctors, setDepartmentDoctors] = useState<DepartmentDoctors | null>(null);

  const [loading, setLoadingAuth] = useState(true); // while checking token
  const [loadingDoctors, setLoadingDoctors] = useState(false);

  // fetch department wise doctors
  const fetchDepartmentDoctors = useCallback(async () => {
    setLoadingDoctors(true);
    try {
      const response = await axios.get("http://localhost:8400/doctor/group-department");
      setDepartmentDoctors(response.data.doctor);
    } catch (err) {
      console.error("Error fetching doctors", err);
    } finally {
      setLoadingDoctors(false);
    }
  }, []);

  // Initialize auth
  useEffect(() => {
    const storedToken = Cookies.get("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
    }

    setLoadingAuth(false); // auth check complete
    fetchDepartmentDoctors();
  }, [fetchDepartmentDoctors]);

  const login = (token: string, user: User) => {
    setToken(token);
    setUser(user);
    Cookies.set("token", token, { expires: 1 });
    localStorage.setItem("user", JSON.stringify(user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    Cookies.remove("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully!");
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        login,
        logout,
        departmentDoctors,
        loading,
        loadingDoctors,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export { AuthContext, AuthProvider };
