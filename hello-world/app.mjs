// Ryan Briggs - Lab 1 (SAM)

// Handler Lambda calls for each API request. It returns an HTTP 200
// with a JSON body that API Gateway passes back to the caller.
export const lambdaHandler = async (event, context) => {
    const response = {
      statusCode: 200,
      body: JSON.stringify({
        message: 'hello my friend',   // changed from 'hello world' (Module 4)
        // Ryan Briggs
      })
    };

    return response;
  };
