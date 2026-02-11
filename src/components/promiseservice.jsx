export function DemoPromise(){
    return new Promise((resolve, reject) => {
    fetch(`https://dummyjson.com/users/1`)
      .then(response => {
        if (!response.ok) {
          reject(new Error("Failed to fetch user"));
          return;
        }
        return response.json();
      })
      .then(data => {
        resolve(data);
      })
      .catch(error => {
        reject(error);
      });
})
}

