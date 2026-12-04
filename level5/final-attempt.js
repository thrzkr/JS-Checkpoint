function FinalAttempt(callback, count) {
  return async (...args) => {
    for (let attempt = 0; attempt <= count; attempt++) {
      try {
        const result = await callback(...args);
        return result;
      }
	  catch (error) {}
    }
    return "Final Attempt Fail";
  };
}

