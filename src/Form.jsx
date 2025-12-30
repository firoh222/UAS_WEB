import React, { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

function FormBasic() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [data, setData] = useState([]);

  if (data.length > 0) {
    alert("Login Berhasil dengan username:");
  }
}
