function Students(){
    const students = [
        {id:1, name:"Emmanuel", course:"Web Development", age: 20, isActive:true, score:95},
        {id:2, name:"Kingsley", course:"Web Development", age: 23, isActive:true, score:100},
        {id:3, name:"John", course:"Forex Trading", age: 19, isActive:false, score:65},
        {id:4, name:"Paul", course:"Data Analysis", age: 21, isActive:true, score:90},
        {id:5, name:"Jewel", course:"Cyber Security", age: 25, isActive:true, score:77},
        {id:6, name:"Peter", course:"Ui/Ux", age: 18, isActive:false, score:80},
        {id:7, name:"Samuel", course:"Programming", age: 17, isActive:true, score:95},
        {id:8, name:"Isaac", course:"Mobile App Development", age: 22, isActive:true, score:65},
        {id:9, name:"Stanley", course:"Forex Trading", age: 29, isActive:false, score:99},
        {id:10, name:"Chiamaka", course:"Cyber Security", age: 30, isActive:false, score:55},
        {id:11, name:"Francisca", course:"Programming", age: 24, isActive:true, score:45}
    ]
    return(
        <>
        <h2> Total Students:{students.length}</h2>
        {students.map(studentInfo =>
            <div className="container" key={studentInfo.id}>
            <hr />
            <em><h3>Name:</h3> {studentInfo.name}<br />
                <h3>Course:</h3> {studentInfo.course}<br />
               <h3> Age:</h3> {studentInfo.age}<br />
                <h3>Score:</h3> {studentInfo.score}<br />
                </em>

                <em className={studentInfo.isActive? "green": "red"}>
                   <h3>Status:</h3> {studentInfo.isActive? "Active": "NotActive"} 
                </em>

                <em className={studentInfo.score >= 70? "green": "red"}>
                    <h3>Result:</h3> {studentInfo.score >= 70? "Passed": "Failed"}
                </em>
            </div>
          
            )}

            <div className="footer">
                   <p>
             © 2026 Kingsley Dashboard
             Version 1.0.0
             Built with React
           </p>
            </div>
        </>
    )
}
export default Students