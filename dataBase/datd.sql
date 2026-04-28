-- --- טבלת משתמשים (שילוב של המשתמשים המקוריים והמשתמשים שהוספת) ---
INSERT INTO users (id, name, username, email, phone, website, street, city, lat, lng, company_name, password) VALUES 
('1', 'Leanne Graham', 'Bret', 'Sincere@april.biz', '1-770-736-8031 x56442', 'hildegard.org', 'Kulas Light', 'Gwenborough', -37.3159, 81.1496, 'Romaguera-Crona', NULL),
('2', 'Ervin Howell', 'Antonette', 'Shanna@melissa.tv', '010-692-6593 x09125', 'anastasia.net', 'Victor Plains', 'Wisokyburgh', -43.9509, -34.4618, 'Deckow-Crist', NULL),
('3', 'Clementine Bauch', 'Samantha', 'Nathan@yesenia.net', '1-463-123-4447', 'ramiro.info', 'Douglas Extension', 'McKenziehaven', -68.6102, -47.0653, 'Romaguera-Jacobson', NULL),
('4', 'Patricia Lebsack', 'Karianne', 'Julianne.OConner@kory.org', '493-170-9623 x156', 'kale.biz', 'Hoeger Mall', 'South Elvis', 29.4572, -164.2990, 'Robel-Corkery', NULL),
('5', 'Chelsey Dietrich', 'Kamren', 'Lucio_Hettinger@annie.ca', '(254)954-1289', 'demarco.info', 'Skiles Walks', 'Roscoeview', -31.8129, 62.5342, 'Keebler LLC', NULL),
('a5a0', 'batziyon', 'batziyon', 'zz', 'zz', '', 'zz', 'zz', 0, 0, '', 'nn'),
('7b89', NULL, 'Bret', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'hildegard.org'),
('454d', 'Bretkjblu', 'Bretkjblu', 'batziyoneven123@gmail.com', '052-8062848', 'hildegard.org', '', '', 0, 0, '', 'hildegard.org'),
('e0fa', 'Bretגידזח', 'Bretגידזח', 'even123@gmail.com', '052-7117708', 'hildegard.org', '', '', 0, 0, '', 'hildegard.org');

-- --- טבלת אלבומים ---
INSERT INTO albums (id, userId, title) VALUES 
('1', '1', 'quidem molestiae enim'),
('2', '1', 'sunt qui excepturi placeat culpa'),
('3', '1', 'omnis laborum odio'),
('11', '2', 'quam nostrum impedit mollitia quod et dolor'),
('12', '2', 'consequatur autem doloribus natus consectetur'),
('21', '3', 'repudiandae voluptatem optio est consequatur rem in temporibus et'),
('31', '4', 'adipisci laborum fuga laboriosam');

-- --- טבלת משימות (Todos) ---
INSERT INTO todos (id, userId, title, completed) VALUES 
('1', '1', 'delectus aut autem', FALSE),
('2', '1', 'quis ut nam facilis et officia qui', FALSE),
('3', '1', 'fugiat veniam minus', FALSE),
('4', '1', 'et porro tempora', TRUE),
('5', '1', 'laboriosam mollitia et enim quasi adipisci quia provident illum', FALSE),
('8', '1', 'quo adipisci enim quam ut ab', TRUE),
('10', '1', 'illo est ratione doloremque quia maiores aut', TRUE),
('21', '2', 'suscipit repellat esse quibusdam voluptatem incidunt', FALSE),
('22', '2', 'distinctio vitae autem nihil ut molestias quo', TRUE),
('25', '2', 'voluptas quo tenetur perspiciatis explicabo natus', TRUE),
('43', '3', 'tempore ut sint quis recusandae', TRUE),
('44', '3', 'cum debitis quis accusamus doloremque ipsa natus sapiente omnis', TRUE);

-- --- טבלת תמונות ---
INSERT INTO photos (id, albumId, title, url, thumbnailUrl) VALUES 
('1', '1', 'accusamus beatae ad facilis cum similique qui sunt', 'https://via.placeholder.com/600/92c952', 'https://via.placeholder.com/150/92c952'),
('2', '1', 'reprehenderit est deserunt velit ipsam', 'https://via.placeholder.com/600/771796', 'https://via.placeholder.com/150/771796'),
('3', '1', 'officia porro iure quia iusto qui ipsa ut modi', 'https://via.placeholder.com/600/24f355', 'https://via.placeholder.com/150/24f355'),
('4', '1', 'culpa odio esse rerum omnis laboriosam voluptate repudiandae', 'https://via.placeholder.com/600/d32776', 'https://via.placeholder.com/150/d32776'),
('5', '1', 'natus nisi omnis corporis facere molestiae rerum in', 'https://via.placeholder.com/600/f66b97', 'https://via.placeholder.com/150/f66b97'),
('11', '1', 'nihil at amet non hic quia qui', 'https://via.placeholder.com/600/1ee8a4', 'https://via.placeholder.com/150/1ee8a4');

-- --- טבלת תגובות ---
INSERT INTO comments (id, postId, name, email, body) VALUES 
('1', 1, 'id labore ex et quam laborum', 'Eliseo@gardner.biz', 'laudantium enim quasi est quidem magnam voluptate ipsam eos tempora quo...'),
('2', 1, 'quo vero reiciendis velit similique earum', 'Jayne_Kuhic@sydney.com', 'est natus enim nihil est dolore omnis voluptatem numquam et omnis occaecati...'),
('3', 1, 'odio adipisci rerum aut animi', 'Nikita@garfield.biz', 'quia molestiae reprehenderit quasi aspernatur aut expedita occaecati...'),
('6', 2, 'et fugit eligendi deleniti quidem qui sint nihil autem', 'Presley.Mueller@myrl.com', 'doloribus at sed quis culpa deserunt consectetur qui praesentium...'),
('11', 3, 'fugit labore quia mollitia quas deserunt nostrum sunt', 'Veronica_Goodwin@timmothy.net', 'ut dolorum nostrum id quia aut est fuga est inventore vel eligendi...');