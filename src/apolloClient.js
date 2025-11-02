import { ApolloClient, InMemoryCache ,HttpLink } from '@apollo/client';

const link = new HttpLink({
uri: 'http://localhost:5000/graphql-b'
});
const client = new ApolloClient({
  link: link,
  cache: new InMemoryCache(),
});

export default client;