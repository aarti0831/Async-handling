//HR Call
function hrCall (){
    setTimeout(()=>{
        let sucess = Math.random() >= 0.5;

        if (sucess){
            console.log("candidate is shortlisted for 1st round.");
            firstRound();
        }else{
            console.log("Looking for another candidate.");
        }
    },1000)
}

//FirstRound
function firstRound() {
    setTimeout (()=>{
        let success = Math.random() >= 0.5;

        if (success) {
            console.log("Candidate is shortlisted for 2nd round.");
            secondRound();
        }else{
            console.log("Candidate failed in 1st round.");
        }
    },900)
}

//SecondRound
function secondRound() {
    setTimeout(()=>{
        let success = Math.random() >= 0.5;

        if(success) {
            console.log("Candidate is shortlisted for 3rd round.")
            thirdRound();
        }else{
            console.log("Candidate failed in 2nd round.");
        }
    },800);
}

//ThirdRound

function thirdRound() {
    setTimeout(()=>{
        let success = Math.random() >= 0.5;

        if(success){
            console.log("Candidate got the job!");

            Swal.fire({
                title: "Congratulation",
                text: "You Got a Job!",
                icon: "success",
            });
        }else{
            console.log("candidate failed in 3rd round.");

            Swal.fire({
                title: "Sorry!",
                text: "Candidate failed in 3rd round.",
                icon: "error",
            });
        }
    },700)
}

hrCall();