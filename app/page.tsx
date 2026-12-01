import Link from "next/link";
import Navigation from "@/components/Navigation";
export default function Home() {
  return (
    <div className="home">
      <h1>My Portfolio</h1>

      <div className="profile-card">
        <img src="C:\Users\Trisha\Downloads\pfpic.jpg"  alt="My Profile"  />

        <h2>Trisha</h2>

        <p>Sahyadri College of Engineering and Management</p>
        <p>Adyar</p>
      </div>

      <Navigation/>
    </div>
  );
}


// export default function Home(){
//   return(
//     <>
//     <h1>Welcome to Home page</h1>
//     <p>this is my page</p>
//     </>
//   )
// }