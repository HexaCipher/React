
import React from 'react'
import Card from './components/card'

function App() {
    return (

        <div className="parent">
            <Card user='Aman Singh' age= {21} img="https://images.unsplash.com/photo-1783293687673-4f25336373e6?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw4OHx8fGVufDB8fHx8fA%3D%3D"/> 
            <Card user='Subrato' age= {20} img='https://plus.unsplash.com/premium_photo-1688430696418-a3ccf3a4f7e2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw5OXx8fGVufDB8fHx8fA%3D%3D'/>
            <Card user='Sumit' age= {19} img="https://images.unsplash.com/photo-1782845988801-e71428345b1c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2NHx8fGVufDB8fHx8fA%3D%3D"/>

        </div >
// props: nothing just a machanism to update the data in ui .It is flow from parent --> child not child --> parent


    )
}

export default App