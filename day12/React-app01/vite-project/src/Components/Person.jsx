import Course from './Course'

export default function Person(){
    const name = "Netra Redekar"
    const age = 21
    const addr = "Ichalkaranji"
    return <div>
        <div>
            <h4>{name.toUpperCase()}width = {120}</h4>
            Age :{age+1}<br/>
            Address:{addr}
            <hr/>
            <Course title = "MERN Full Stack" duration={80} fees = {14000.0}/>
            <Course title = "Java Full Stcak" duration = {100} fees = {18000.0}/>
            <Course title = "Agentic AI" duration = {60} fees = {12000.0}/>
            <Course title = "Device Drivera" duration = {150} fees = {24000.0}/>
        </div>
    </div>
}