function Card(props) {
   
    return (
        <div className='card'>
            <img src={props.img} alt="profile pic" />
            <h1>{props.user}</h1>
            <p>Hey I am {props.user} I am {props.age} years old what about you </p>
            <button>View Profile</button>
        </div>
    )
}
export default Card