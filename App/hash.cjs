// Băm mật khẩu
const bcrypt = require('bcrypt');
const password = '123456'; // mật khẩu bạn muốn

bcrypt.hash(password, 10, function(err, hash) {
  console.log('Mật khẩu hash là:', hash);
});