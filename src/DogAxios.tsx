import React, { useEffect, useState } from 'react';
import axios, { AxiosError } from 'axios';

// Define the user type based on the API response
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: {
    color: string;
    type: string;
  };
  domain: string;
  ip: string;
  address: {
    address: string;
    city: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    postalCode: string;
    state: string;
  };
  macAddress: string;
  university: string;
  bank: {
    cardExpire: string;
    cardNumber: string;
    cardType: string;
    currency: string;
    iban: string;
  };
  company: {
    address: {
      address: string;
      city: string;
      coordinates: {
        lat: number;
        lng: number;
      };
      postalCode: string;
      state: string;
    };
    department: string;
    name: string;
    title: string;
  };
  ein: string;
  ssn: string;
  userAgent: string;
}

const USER_API_URL = 'https://dummyjson.com/users/199';

const DogAxios: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<User>(USER_API_URL);
        if (isMounted) {
          setUser(response.data);
        }
      } catch (err) {
        const axiosError = err as AxiosError;
        if (isMounted) {
          setError(axiosError.response?.status ? `Error: ${axiosError.response.status}` : 'An error occurred');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchUser();
    return () => { isMounted = false; };
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!user) return <div>No user data found.</div>;

  return (
    <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-6 mt-8">
      <div className="flex items-center gap-4 mb-4">
        <img src={user.image} alt={user.firstName} className="w-20 h-20 rounded-full object-cover border" />
        <div>
          <h2 className="text-xl font-bold">{user.firstName} {user.lastName}</h2>
          <p className="text-gray-600">{user.email}</p>
        </div>
      </div>
      <ul className="text-gray-700 text-sm space-y-1">
        <li><strong>Username:</strong> {user.username}</li>
        <li><strong>Gender:</strong> {user.gender}</li>
        <li><strong>Age:</strong> {user.age}</li>
        <li><strong>Phone:</strong> {user.phone}</li>
        <li><strong>Birth Date:</strong> {user.birthDate}</li>
        <li><strong>Address:</strong> {user.address.address}, {user.address.city}, {user.address.state}</li>
        <li><strong>Company:</strong> {user.company.name} ({user.company.department})</li>
        <li><strong>University:</strong> {user.university}</li>
      </ul>
    </div>
  );
};

export default DogAxios;