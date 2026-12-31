import Course from './Course'
import NatureImg from'../assets/NatureImg.jpg'

export default function Person(){
    const name = "Netra Redekar"
    const age = 21
    const addr = "Pune"
    return <div>
        <div>
            <h4>{name.toUpperCase()}</h4>
            Age:{age+1}<br/>
            Address:{addr}
            <hr/>
            <img src = {NatureImg} width = {80}/>
            <Course title = "MERN Full Stack"duration={80}fees = {14000.0}/>
            <Course title = "Java Full Stack"duration ={100}fees={18000.0}/>
            <Course title = "Agentic AI"duration ={60}fees={12000.0}/>
            <Course title = "Device Drivers"duration = {120}fees ={21000.0}/>
        </div>
    </div>
}