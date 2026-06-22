#!/bin/bash

CONTAINER_NAME="mongodb"
DB_NAME="posts-app"
OUTPUT="posts-export-$(date +%Y%m%d).txt"

echo "Connecting to MongoDB container [${CONTAINER_NAME}] and exporting posts..."

if [ -f "./secrets/db_username.txt" ] && [ -f "./secrets/db_password.txt" ]; then
    DB_USER=$(cat ./secrets/db_username.txt | tr -d '\r\n')
    DB_PASS=$(cat ./secrets/db_password.txt | tr -d '\r\n')
else
    echo "Error: Secrets files not found in ./secrets/"
    exit 1
fi

docker exec -i ${CONTAINER_NAME} mongosh "mongodb://${DB_USER}:${DB_PASS}@localhost:27017/${DB_NAME}?authSource=admin" --quiet --eval '
db.posts.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "name",
      foreignField: "username",
      as: "author"
    }
  },
  { 
    $unwind: {
      path: "$author",
      preserveNullAndEmptyArrays: true
    } 
  },
  {
    $project: {
      postName: { $ifNull: ["$name", "Untitled Post"] },
      description: { $ifNull: ["$discription", "No Description"] },
      age: { $ifNull: ["$age", "N/A"] },
      username: { $ifNull: ["$author.username", "Unknown User"] },
      email: { $ifNull: ["$author.email", "No Email"] }
    }
  }
]).forEach(post => {
  print("========================================");
  print("Post Name:    " + post.postName);
  print("Description:  " + post.description);
  print("Age:          " + post.age);
  print("Created By:   " + post.username);
  print("Email:        " + post.email);
  print("");
});
' > "${OUTPUT}"

echo "Export complete: ${OUTPUT}"
echo "----------------------------------------"
cat "${OUTPUT}"