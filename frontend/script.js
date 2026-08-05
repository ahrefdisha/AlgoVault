let records = JSON.parse(localStorage.getItem("records")) || [];
let deletedStack = [];

displayRecords();

function saveData() {
    localStorage.setItem("records", JSON.stringify(records));
}

function updateCount() {
    document.getElementById("count").innerText = records.length;
}

function addRecord() {

    let problem = document.getElementById("problem").value.trim();
    let difficulty = document.getElementById("difficulty").value;
    let topic = document.getElementById("topic").value;

    if(problem===""){
        alert("Enter Problem Name");
        return;
    }

    let record = {
        problem,
        difficulty,
        topic
    };

    records.push(record);

    saveData();
    displayRecords();

    document.getElementById("problem").value="";
}

function displayRecords(list = records){

    let output="";

    if(list.length===0){

        output="<p>No Records Found</p>";

    }else{

        list.forEach((record,index)=>{

            output += `
            <div class="record">

                <h3>${record.problem}</h3>

                <p><b>Difficulty :</b> ${record.difficulty}</p>

                <p><b>Topic :</b> ${record.topic}</p>

                <button class="deleteBtn" onclick="deleteRecord(${index})">
                    Delete
                </button>

            </div>
            `;

        });

    }

    document.getElementById("records").innerHTML=output;

    updateCount();
}

function searchRecord(){

    let key=document.getElementById("search").value.toLowerCase();

    let result=records.filter(r=>
        r.problem.toLowerCase().includes(key)
    );

    displayRecords(result);

}

function deleteRecord(index){

    deletedStack.push(records[index]);

    records.splice(index,1);

    saveData();

    displayRecords();

}

function undoDelete(){

    if(deletedStack.length===0){

        alert("Nothing to Undo");

        return;

    }

    records.push(deletedStack.pop());

    saveData();

    displayRecords();

}
