
const usingInterval=()=>{
    let s = "";
    let i = 0;

    const interval = setInterval(() => {
        s += "=";
        process.stdout.write(`\r${s}`);
        i++;

        if (i === 10) {
            clearInterval(interval);
            process.stdout.write("\n");
        }
    }, 300);

}


function usingTimeout (){
    const sleep = ms => new Promise(r => setTimeout(r, ms));

    async function progress() {
        let s = "";

        for (let i = 0; i < 10; i++) {
            s += "=";
            process.stdout.write(`\r${s}`);
            await sleep(1000);
        }
        process.stdout.write("\n");
    }

    progress();

}

usingInterval()
// usingTimeout()




