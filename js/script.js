
document.addEventListener("DOMContentLoaded", () => {
  LENGTH = document.querySelector(".count");


function lengthCheck() {}


function getByteLength(str) {
  let byte = 0;
  for (let i = 0; i < str.length; i++) {
    // 유니코드 값이 128보다 크면 한글(또는 특수문자)로 간주
    if (str.charCodeAt(i) > 128) {
      byte += 2; // 한글 2byte
    } else {
      byte += 1; // 영문/숫자 1byte
    }
  }
  return byte;
}

console.log(getByteLength(LENGTH));





});
