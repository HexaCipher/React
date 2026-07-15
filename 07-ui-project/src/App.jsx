import { useState } from 'react'

import Section1 from './components/Section-1/Section1'
import Section2 from './components/Section-2/Section2'

function App() {
  const users = [
    {
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Satisfied'

    },
    {
      img: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      intro: '',
      tag: 'Underserverd'

    },
    {
      img: 'https://media.istockphoto.com/id/1359179449/photo/young-man-stock-photo.jpg?s=1024x1024&w=is&k=20&c=Q_KKjWeD51dTIVj3yD8UvESEmMIpimX8zRStPeJui_0=',
      intro: '',
      tag: 'Underbanked'

    }
  

  ]

  return (
    <>
      <Section1 users={users}/>
      <Section2 />

    </>
  )
}

export default App
