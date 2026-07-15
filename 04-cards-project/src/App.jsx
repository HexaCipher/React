
import React from 'react'
import Card from './components/card'

function App() {
   const jobOpenings = [
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    companyName: "Google",
    datePosted: "2 days ago",
    post: "Senior Software Engineer (Backend)",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$85 per hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    companyName: "Meta",
    datePosted: "5 days ago",
    post: "Frontend Developer (React)",
    tag1: "Full-time",
    tag2: "Junior level",
    pay: "$60 per hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=apple.com&sz=128",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "iOS Engineer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$75 per hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "3 weeks ago",
    post: "Cloud Support Associate",
    tag1: "Part-time",
    tag2: "Junior level",
    pay: "$40 per hour",
    location: "Gurugram, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=netflix.com&sz=128",
    companyName: "Netflix",
    datePosted: "10 weeks ago",
    post: "Senior UI/UX Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$95 per hour",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=microsoft.com&sz=128",
    companyName: "Microsoft",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Full-time",
    tag2: "Mid level",
    pay: "$70 per hour",
    location: "Noida, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=google.com&sz=128",
    companyName: "Google",
    datePosted: "1 week ago",
    post: "Security Engineer Intern",
    tag1: "Part-time",
    tag2: "Junior level",
    pay: "$45 per hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=meta.com&sz=128",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "Data Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$90 per hour",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=amazon.com&sz=128",
    companyName: "Amazon",
    datePosted: "6 days ago",
    post: "SDE-1",
    tag1: "Full-time",
    tag2: "Junior level",
    pay: "$55 per hour",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://www.google.com/s2/favicons?domain=adobe.com&sz=128",
    companyName: "Adobe",
    datePosted: "5 weeks ago",
    post: "DevOps Engineer",
    tag1: "Full-time",
    tag2: "Senior level",
    pay: "$80 per hour",
    location: "Noida, India"
  }
];

    return (

        <div className="parent">


            {jobOpenings.map(function (elem) {
                return <Card brandLogo={elem.brandLogo} companyName={elem.companyName} dataPosted={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
            })}

        </div >



    )
}

export default App