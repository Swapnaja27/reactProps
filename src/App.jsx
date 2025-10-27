import React from 'react'
import {Bookmark} from 'lucide-react';
import Card from './components/card';

const App = ()=>{
  const companies = [
  {
    logo: "https://icon-library.com/images/amazon-logo-icon/amazon-logo-icon-4.jpg",
    name: "Amazon",
    posted: "5 days ago",
    role: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    pay: "$120/hr",
    location: "Mumbai, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
    name: "Microsoft",
    posted: "3 days ago",
    role: "Frontend Developer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$100/hr",
    location: "Bangalore, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png",
    name: "Google",
    posted: "1 week ago",
    role: "Software Engineer",
    type: "Full Time",
    level: "Senior Level",
    pay: "$150/hr",
    location: "Hyderabad, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/732/732228.png",
    name: "Adobe",
    posted: "2 days ago",
    role: "Product Designer",
    type: "Remote",
    level: "Mid Level",
    pay: "$90/hr",
    location: "Pune, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/888/888879.png",
    name: "Netflix",
    posted: "4 days ago",
    role: "Backend Developer",
    type: "Contract",
    level: "Senior Level",
    pay: "$140/hr",
    location: "Chennai, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/174/174857.png",
    name: "LinkedIn",
    posted: "6 days ago",
    role: "Full Stack Engineer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$110/hr",
    location: "Delhi, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/888/888846.png",
    name: "Spotify",
    posted: "2 days ago",
    role: "Data Analyst",
    type: "Part Time",
    level: "Junior Level",
    pay: "$80/hr",
    location: "Remote",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/882/882736.png",
    name: "Tesla",
    posted: "1 day ago",
    role: "UI Engineer",
    type: "Full Time",
    level: "Mid Level",
    pay: "$130/hr",
    location: "Pune, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png",
    name: "Airbnb",
    posted: "5 days ago",
    role: "Frontend Engineer",
    type: "Remote",
    level: "Senior Level",
    pay: "$125/hr",
    location: "Bangalore, India",
  },
  {
    logo: "https://cdn-icons-png.flaticon.com/512/5968/5968764.png",
    name: "Slack",
    posted: "7 days ago",
    role: "React Developer",
    type: "Contract",
    level: "Mid Level",
    pay: "$95/hr",
    location: "Hyderabad, India",
  },
];

  return(
    <div className="parent">
      {companies.map((elem,index)=>{
        return <Card company={elem.name} post={elem.posted} role={elem.role} type={elem.type} location={elem.location} 
level={elem.level} pay={elem.pay} logo={elem.logo}
        />
      })}
    </div>
  )
}
export default App;