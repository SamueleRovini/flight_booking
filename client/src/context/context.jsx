import { createContext, useState, useEffect } from "react";

export const BookingContext = createContext();



export function BookingProvider({ children }) {
  const [bookingData, setBookingData] = useState({
    token: null,
    user: null,

    isReturn: false,
    searchParams: {
      origin: "",
      destination: "",
      date: "",
      returnDate: "",
      numPassengers: 1,
    },
    departureFlight: null,
    returnFlight: null,
    passengers: [],
    baggage: [],
    totalPrice: 0
  });

  

  const updateBooking = (newData) => {
    setBookingData(prev => ({ ...prev, ...newData }));
  };

  const resetBooking = () => {
    setBookingData(prev => ({
      ...prev,    
      isReturn: false,
      searchParams: {
        origin: "",
        destination: "",
        date: "",
        returnDate: "",
        numPassengers: 1,
      },
      departureFlight: null,
      returnFlight: null,
      passengers: [],
      baggage: [],
      totalPrice: 0
    }));
  };

  const loginUser = (user, token) => {
    localStorage.setItem("user", JSON.stringify(user));
    localStorage.setItem("token", token);
    setBookingData(prev => ({ ...prev, user, token }));
    
  };

  const logoutUser = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setBookingData(prev => ({...prev, user: null, token: null }));
  };
    
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    const savedToken = localStorage.getItem("token");
    if (savedUser && savedToken) {
      setBookingData(prev => ({ ...prev, user: JSON.parse(savedUser), token: savedToken }));
    }
  }, []);

  return (
    <BookingContext.Provider value={{
      bookingData,
      updateBooking,
      resetBooking,
      loginUser,
      logoutUser
    }}>
      {children}
    </BookingContext.Provider>
  );
}
