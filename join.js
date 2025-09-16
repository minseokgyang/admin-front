const form = document.getElementById("form")

form.addEventListener("submit", function(event){
    event.preventDefault()

    let userId = event.target.id.value
    let userPw1 = event.target.pw1.value
    let userPw2 = event.target.pw2.value
    let userName = event.target.name.value
    let userPhone = event.target.phone.value
    let userPosition = event.target.position.value
    let userGender = event.target.gender.value
    let userEmail = event.target.email.value
    
        
        if(userId.length < 6){
            alert("아이디가 너무 짧아요. 6자 이상 입력해주시오.")
            return
        }

        if(userPw1.length < 8){
            alert("비밀번호가 너무 짧아요. 8자 이상 입력해주시오.")
            return
        }else if(userPw1.legth >= 30){
            alert("비밀번호가 너무 길어요. 30자 미만으로 입력해주세요.")
        }

        if(userPw1 !== userPw2){
            alert("비밀번호가 일치하지 않습니다.")
            return
        }

        document.body.innerHTML = ""
        document.write(`
            <p>${userId}님 환영합니다.</p>
            <ul>
                <li>아이디: ${userId}</li>
                <li>이름: ${userName}</li>
                <li>전화번호: ${userPhone}</li>
                <li>원하는직무: ${userPosition}</li>
            </ul>
            `)
    })