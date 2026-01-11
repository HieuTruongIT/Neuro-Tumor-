export async function saveUserToServer(user) {
  const userData = {
    uid: user.uid,        
    name: user.displayName, 
    email: user.email,    
    photoURL: user.photoURL,
    provider: "google"      
  };

  const response = await fetch(
    "http://localhost:8080/api/v1/users/auth/method/firebase",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData), 
    }
  );

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Failed to save user");
  return data;
}
