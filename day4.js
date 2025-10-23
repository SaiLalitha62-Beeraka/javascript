
//     a="string"
//     b=a.toUpperCase();
//     console.log(b);
//     name="SAILALITHA"
//     tolower=name.toLowerCase();
//     console.log(tolower);
//     firstchar=name.charAt(0);
//     console.log(firstchar)
//     lastchar=name.charAt(name.length-1);
//     console.log(lastchar)
//     lengthofstring=name.length;
//     console.log(lengthofstring);
//     includeschar=name.includes("A")
//     console.log(includeschar)
//     index=name.indexOf("u");
//     console.log(index)
//     substring=name.substring(1,4);
//     console.log(substring);
//     splitname=name.split("");
//         console.log(splitname);
//         trimname="   pavwn  ".trim();
//         console.log(trimname);
//         replacename=name.replace("A","a")
//         console.log(replacename)
// repeatname=name.repeat(3);
// console.log(repeatname)
a="string"
l=a.length
r=" "
for (i=0;i<l;i++){
    if (i%2==0){
        r=a[i]+" "+r
    console.log(r)

    }
}
