## Q1
App                      (aucune prop)

├─ Entete         nom : string, slogan : string

└─ SectionMenu    titre : string, plats : tableau d'objets plat

    └─ CartePlat      plat : objet { id, nom, description, prix (number),vegetarien (boolean), epuise (boolean), categorie }

## Q2 

Dans App.jsx, on trouve :

```
{CATEGORIES.map(({ id, titre }) => (
  <SectionMenu
    key={id}
    titre={titre}
    plats={menu.filter((p) => p.categorie === id)}
  />
))}
```

map() parcourt toutes les catégories.
Il crée un composant SectionMenu pour chaque catégorie.
filter() récupère uniquement les plats appartenant à la catégorie concernée.

Il y a donc 4 composants SectionMenu :

Catégorie    Nombre de plats reçu
Entrées        3
Plats          4
Desserts       3
Boissons       2

## Q3

Dans CartePlat.jsx, on trouve :

```
<article className={epuise ? "carte epuise" : "carte"}>
```

La classe dépend de la valeur de epuise.

C'est un opérateur ternaire :

Si epuise vaut true, la classe est carte epuise.
Sinon, la classe est carte.

Pour les badges :

```
{vegetarien && <span className="badge badge-vege">Végétarien</span>}
```

```
{epuise && <span className="badge badge-epuise">Épuisé</span>}```
```

C'est du rendu conditionnel avec l'opérateur logique &&.
Si vegetarien vaut true alors le badge Végétarien apparaît.
Si epuise vaut true alors le badge Épuisé apparaît.

## Q4

La prop key sert à identifier de manière unique chaque élément d'une liste dans React. Elle permet à React de reconnaître les éléments lorsqu'une liste est modifiée (ajout, suppression ou modification).

Dans notre projet, elle est utilisée deux fois :

Dans App.jsx, sur les composants SectionMenu avec key={id}.

Dans SectionMenu.jsx, sur les composants CartePlat avec key={p.id}.

Elle permet donc à React de suivre correctement chaque composant créé avec map().

Après avoir retiré temporairement  'key={id}' dans App.jsx, la console du navigateur affiche l'avertissement suivant : "Each child in a list should have a unique "key" prop." Cela montre que React a besoin de la prop 'key' pour identifier les éléments d'une liste. J'ai ensuite remis 'key={id}'.


## Q5

Il faut uniquement modifier le fichier src/data/menu.js pour ajouter le nouveau plat dans le tableau menu, en lui attribuant la catégorie "dessert".

Aucun autre fichier ne doit être modifié, car App.jsx récupère automatiquement les plats selon leur catégorie grâce à filter(). Le titre de la section et le nombre de plats sont également mis à jour automatiquement grâce à plats.length dans SectionMenu.jsx.

## Q6

Je placerais cet état dans le composant App.

Parce que App est le composant parent de toutes les sections et peut donc gérer les quantités de tous les plats.

Chaque plat pourra avoir sa propre quantité grâce à son identifiant (id).

On pourra ensuite transmettre les quantités aux composants SectionMenu et CartePlat avec des props.

