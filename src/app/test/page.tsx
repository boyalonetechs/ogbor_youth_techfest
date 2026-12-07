"use client";
import { useState } from "react";

export default function page() {
  const [input, setInput] = useState("");
  const users = [
    {
      id: 1,
      name: "Divine Timothy",
      role: "Developer",
      image:
        "https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    },
    {
      id: 2,
      name: "Godstime",
      role: "Designer",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRr-UNKHXVT3j4oKMu6onAE4HZXPCzT4sDC1UEN7mOKEYX7Z0SnUuLa05BB&s=10",
    },
    {
      id: 3,
      name: "John",
      role: "Video Editor",
      image:
        "https://media.sproutsocial.com/uploads/2022/06/profile-picture.jpeg",
    },
    {
      id: 4,
      name: "Mary",
      role: "Manager",
      image:
        "https://media.istockphoto.com/id/1437816897/photo/business-woman-manager-or-human-resources-portrait-for-career-success-company-we-are-hiring.jpg?s=612x612&w=0&k=20&c=tyLvtzutRh22j9GqSGI33Z4HpIwv9vL_MZw_xOE19NQ=",
    },
    {
      id: 5,
      name: "Peter",
      role: "Analysist",
      image:
        "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg",
    },
  ];

  const search = input;

  const getUsers = users
    .filter((user) => {
      if (user.role === search) {
        return user;
      } else {
        return <>No users Found</>;
      }
    })
    .map((user) => (
      <div
        className="relative h-54 w-54 overflow-hidden flex flex-col justify-end"
        key={user.id}
      >
        <img src={user.image} className="h-full absolute w-full object-cover" />
        <div className="p-3 absolute bg-linear text-white bg-linear-to-b from-transparent via-black/50 to-black/80 w-full">
          <h1 className="font-bold">{user.name}</h1>
          <p className="text-xs">{user.role}</p>
        </div>
      </div>
    ));

  return (
    <div className="w-full h-screen flex flex-col items-center text-black bg-white">
      {/* search */}
      <div className="p-6 flex items-center gap-x-0">
        <input
          type="text"
          className="border border-gray-300 font-300 text-black/90 focus:outline-none text-sm px-4 py-1.5"
          onChange={(e) => setInput(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 justify-center gap-2">
        {getUsers}
      </div>
    </div>
  );
}
