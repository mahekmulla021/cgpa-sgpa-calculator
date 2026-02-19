function addRow(){
    const div=document.createElement("div");
    div.className="row";
    div.innerHTML=`
        <div class="field">
            <label>Credits</label>
            <input type="number" class="credit">
        </div>

        <div class="field">
            <label>Grade</label>
            <select class="grade">
                <option value="10">O</option>
                <option value="9">A+</option>
                <option value="8">A</option>
                <option value="7">B+</option>
                <option value="6">B</option>
                <option value="5">C</option>
                <option value="0">F</option>
            </select>
        </div>
    `;
    document.getElementById("subjects").appendChild(div);
}

function calcSGPA(){
    let credits=document.querySelectorAll(".credit");
    let grades=document.querySelectorAll(".grade");

    let totalPoints=0;
    let totalCredits=0;

    for(let i=0;i<credits.length;i++){
        let c=parseFloat(credits[i].value);
        let g=parseFloat(grades[i].value);

        if(!isNaN(c)){
            totalPoints += c*g;
            totalCredits += c;
        }
    }

    let sgpa = totalPoints/totalCredits;
    document.getElementById("sgpaResult").innerText="SGPA = "+sgpa.toFixed(2);
}

function calcCGPA(){
    let sum=parseFloat(document.getElementById("totalSGPA").value);
    let sem=parseFloat(document.getElementById("semCount").value);

    let cgpa=sum/sem;
    document.getElementById("cgpaResult").innerText="CGPA = "+cgpa.toFixed(2);
}

function resetAll(){
    location.reload();
}
