
CREATE TABLE studios (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country VARCHAR(100),
    founded_year INT
);

CREATE TABLE directors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    birth_year INT,
    nationality VARCHAR(100)
);

CREATE TABLE genres (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE films (
    id SERIAL PRIMARY KEY,
    ghibli_id VARCHAR(50) UNIQUE,   -- maps to API id
    title VARCHAR(255) NOT NULL,
    original_title VARCHAR(255),
    original_title_romanised VARCHAR(255),
    description TEXT,
    director VARCHAR(255),
    producer VARCHAR(255),
    release_date INT,
    running_time INT,
    rt_score INT,
    poster_url TEXT
);
CREATE TABLE characters (
    id SERIAL PRIMARY KEY,
    ghibli_id VARCHAR(50) UNIQUE,
    name VARCHAR(255),
    gender VARCHAR(50),
    age VARCHAR(50),
    eye_color VARCHAR(50),
    hair_color VARCHAR(50)
);
CREATE TABLE locations (
    id SERIAL PRIMARY KEY,
    ghibli_id VARCHAR(50) UNIQUE,
    name VARCHAR(255),
    climate VARCHAR(255),
    terrain VARCHAR(255)
);

CREATE TABLE species (
    id SERIAL PRIMARY KEY,
    ghibli_id VARCHAR(50) UNIQUE,
    name VARCHAR(255)),
    classification VARCHAR(255)
);
CREATE TABLE vehicles (
    id SERIAL PRIMARY KEY,
    ghibli_id VARCHAR(50) UNIQUE,
    name VARCHAR(255),
    description TEXT,
    vehicle_class VARCHAR(255)
);





CREATE TABLE voice_actors (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    birth_year INT,
    nationality VARCHAR(100)
);

CREATE TABLE film_directors (
    film_id INT REFERENCES films(id) ON DELETE CASCADE,
    director_id INT REFERENCES directors(id) ON DELETE CASCADE,
    PRIMARY KEY (film_id, director_id)
);

CREATE TABLE film_genres (
    film_id INT REFERENCES films(id) ON DELETE CASCADE,
    genre_id INT REFERENCES genres(id) ON DELETE CASCADE,
    PRIMARY KEY (film_id, genre_id)
);

CREATE TABLE film_characters (
    film_id INT REFERENCES films(id) ON DELETE CASCADE,
    character_id INT REFERENCES characters(id) ON DELETE CASCADE,
    PRIMARY KEY (film_id, character_id)
);

CREATE TABLE character_voice_actors (
    character_id INT REFERENCES characters(id) ON DELETE CASCADE,
    voice_actor_id INT REFERENCES voice_actors(id) ON DELETE CASCADE,
    PRIMARY KEY (character_id, voice_actor_id)
);
CREATE TABLE film_locations (
    film_id INT REFERENCES films(id),
    location_id INT REFERENCES locations(id),
    PRIMARY KEY (film_id, location_id)
);
CREATE TABLE character_species (
    character_id INT REFERENCES characters(id),
    species_id INT REFERENCES species(id),
    PRIMARY KEY (character_id, species_id)
);
CREATE TABLE film_vehicles (
    film_id INT REFERENCES films(id),
    vehicle_id INT REFERENCES vehicles(id),
    PRIMARY KEY (film_id, vehicle_id)
);






CREATE INDEX idx_films_title ON films(title);
CREATE INDEX idx_films_release_year ON films(release_year);
CREATE INDEX idx_genres_name ON genres(name);
CREATE INDEX idx_directors_name ON directors(name);
CREATE INDEX idx_characters_name ON characters(name);

CREATE INDEX idx_film_directors_film ON film_directors(film_id);
CREATE INDEX idx_film_directors_director ON film_directors(director_id);

CREATE INDEX idx_film_genres_film ON film_genres(film_id);
CREATE INDEX idx_film_genres_genre ON film_genres(genre_id);

CREATE INDEX idx_film_characters_film ON film_characters(film_id);
CREATE INDEX idx_film_characters_character ON film_characters(character_id);

CREATE INDEX idx_character_voice_actor_char ON character_voice_actors(character_id);
CREATE INDEX idx_character_voice_actor_va ON character_voice_actors(voice_actor_id);
