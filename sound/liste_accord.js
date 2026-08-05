let accord = document.getElementById("accord_a_trouver");




let list_accord = [
//Accord majeur :
    
    {nom : "Ab",
     notes : "Ab C Eb",
     type : "maj",
     level : 2,
    },

    {nom : "A",
     notes : "A C# E",
     type : "maj",
     level : 1,
    },

    {nom : "A#",
     notes : "A# C## E#",
     type : "maj",
     level : 2,
    },
    
    {nom : "Bb",
     notes : "Bb D F",
     type : "maj",
     level : 2,
    },

    {nom : "B",
     notes : "B D# F#",
     type : "maj",
     level : 1,
    },

    {nom : "B#",
     notes : "B# D## F##",
     type : "maj",
     level : 2,
    },

    {nom : "Cb",
     notes : "Cb Eb Gb",
     type : "maj",
     level : 2,
    },

    {nom : "C",
     notes : "C E G",
     type : "maj",
     level : 1,
    },

    {nom : "C#",
     notes : "C# E# G#",
     type : "maj",
     level : 2,
    },

    {nom : "Db",
     notes : "Db F Ab",
     type : "maj",
     level : 2,
    },

    {nom : "D",
     notes : "D F# A",
     type : "maj",
     level : 1,
    },

    {nom : "D#",
     notes : "D# F## A#",
     type : "maj",
     level : 2,
    },

    {nom : "Eb",
     notes : "Eb G Bb",
     type : "maj",
     level : 2,
    },

    {nom : "E",
     notes : "E G# B",
     type : "maj",
     level : 1,
    },

    {nom : "E#",
     notes : "E# G## B#",
     type : "maj",
     level : 2,
    },

    {nom : "Fb",
     notes : "Fb Ab Cb",
     type : "maj",
     level : 2,
    },

    {nom : "F",
     notes : "F A C",
     type : "maj",
     level : 1,
    },

    {nom : "F#",
     notes : "F# A# C#",
     type : "maj",
     level : 2,
    },

    {nom : "Gb",
     notes : "Gb Bb Db",
     type : "maj",
     level : 2,
    },

    {nom : "G",
     notes : "G B D",
     type : "maj",
     level : 1,
    },

    {nom : "G#",
     notes : "G# B# D#",
     type : "maj",
     level : 2,
    }, 



//Accord mineur :
    
    {nom : "Abm",
     notes : "Ab Cb Eb",
     type : "min",
     level : 2,
    },

    {nom : "Am",
     notes : "A C E",
     type : "min",
     level : 1,
    },

    {nom : "A#m",
     notes : "A# C# E#",
     type : "min",
     level : 2,
    },
    
    {nom : "Bbm",
     notes : "Bb Db F",
     type : "min",
     level : 2,
    },

    {nom : "Bm",
     notes : "B D F#",
     type : "min",
     level : 1,
    },

    {nom : "B#m",
     notes : "B# D# F##",
     type : "min",
     level : 2,
    },

    {nom : "Cbm",
     notes : "Cb Ebb Gb",
     type : "min",
     level : 2,
    },

    {nom : "Cm",
     notes : "C Eb G",
     type : "min",
     level : 1,
    },

    {nom : "C#m",
     notes : "C# E G#",
     type : "min",
     level : 2,
    },

    {nom : "Dbm",
     notes : "Db Fb Ab",
     type : "min",
     level : 2,
    },

    {nom : "Dm",
     notes : "D F A",
     type : "min",
     level : 1,
    },

    {nom : "D#m",
     notes : "D# F# A#",
     type : "min",
     level : 2,
    },

    {nom : "Ebm",
     notes : "Eb Gb Bb",
     type : "min",
     level : 2,
    },

    {nom : "Em",
     notes : "E G B",
     type : "min",
     level : 1,
    },

    {nom : "E#m",
     notes : "E# G# B#",
     type : "min",
     level : 2,
    },

    {nom : "Fbm",
     notes : "Fb Abb Cb",
     type : "min",
     level : 2,
    },

    {nom : "Fm",
     notes : "F Ab C",
     type : "min",
     level : 1,
    },

    {nom : "F#m",
     notes : "F# A C#",
     type : "min",
     level : 2,
    },

    {nom : "Gbm",
     notes : "Gb Bbb Db",
     type : "min",
     level : 2,
    },

    {nom : "Gm",
     notes : "G Bb D",
     type : "min",
     level : 1,
    },

    {nom : "G#m",
     notes : "G# B D#",
     type : "min",
     level : 2,
    }, 



];
