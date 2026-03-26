CREATE TABLE register (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(100)
);

create table food(
id serial primary key,
name varchar(100) not null,
foodtype varchar(100) not null,
price integer not null
);

select *from register;

select *from food;

drop table register;


