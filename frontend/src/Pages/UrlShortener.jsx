import { Container } from '@mantine/core';
import { useState } from 'react';
import UrlForm from '../Components/urlform';       // Corrected import
import UrlResponse from '../Components/UrlResponse';   // Corrected import

export default function UrlShortener() {
  const [response, setResponse] = useState(null);

  return (
    <Container size={"xs"}>
      {response ? (
        <UrlResponse response={response} />
      ) : (
        <UrlForm setResponse={setResponse} />
      )}
    </Container>
  );
}