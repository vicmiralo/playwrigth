/* export const users = {
  standard: {
    username: "standard_user",
    password: "secret_sauce",
  },
}; */
export const users = [
  {
    type: "standard",
    username: "standard_user",
    password: "secret_sauce",
    expectedUrl: "/inventory.html",
  },
  {
    type: "locked",
    username: "locked_out_user",
    password: "secret_sauce",
    expectedError: "Sorry, this user has been locked out.",
  },
];
