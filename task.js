/* Problem 1: Determine the Day Type (Weekday or Weekend)*/
function determineDayType(day) {
    if (day === 'Saturday' || day === 'Sunday') {
        console.log("It's Weekend");
    } else {
        console.log("It's Weekdays")
    }
}
determineDayType("Saturday")


/* Problem 2: Traffic Light Simulator */


function trafficLightSimulator(lightColor) {
    if (lightColor === 'red') {
        console.log("Stop!")
    } else if (lightColor === 'yellow') {
        console.log("Prepare to stop")
    } else {
        console.log("Go")
    }
}
//trafficLightSimulator("red")

/* Problem 3: Check if a Temperature is Hot, Cold, or Moderate */

function temperatureCheck(temp) {

    if (temp > 30) {
        console.log("Hot")
    } else if (temp >= 15 && temp <= 30) {
        console.log("Moderate")
    } else {
        console.log("Cold")
    }
}
// temperatureCheck(29);

/* Problem 4: Simple Login Check */

function loginCheck(username, password) {
    const preUser = 'forhad75';
    const prePass = 3322;
    if (preUser === username && prePass === password) {
        console.log("Login Successfully");
    } else {
        console.log("Wrong User or password!!");
    }
}
// loginCheck("forhad75" , 3522);