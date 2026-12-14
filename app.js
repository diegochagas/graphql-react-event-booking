const express = require('express');
const { createHandler } = require('graphql-http/lib/use/express');
const mongoose = require('mongoose');

const graphQlSchema = require('./graphql/schema/index');
const graphQlResolvers = require('./graphql/resolvers/index');
const isAuth = require('./middleware/is-auth');

const app = express();

app.use(express.json());

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*')
    res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    
    if (req.method === 'OPTIONS') return res.sendStatus(200);

    next();
})

app.use(isAuth);

// Resolvers read req.isAuth / req.userId, so the Express request stays the
// GraphQL context, as it was with express-graphql.
app.all('/graphql', createHandler({
    schema: graphQlSchema,
    rootValue: graphQlResolvers,
    context: req => req.raw
}));

const mongoConnectionString = `mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@cluster0.st71z.mongodb.net/${process.env.MONGO_DB}?retryWrites=true&w=majority`;

mongoose.connect(mongoConnectionString)
    .then(() => app.listen(8000))
    .catch(err => console.error(err));

