export type CityStory={slug:string;name:string;region:string;landmark:string;near:string[]};
export const cityStories:CityStory[]=[
{slug:'bordeaux',name:'Bordeaux',region:'Gironde · Nouvelle-Aquitaine',landmark:'Place de la Bourse et miroir d’eau',near:['toulouse','nantes','paris']},
{slug:'paris',name:'Paris',region:'Île-de-France',landmark:'La Seine et la tour Eiffel',near:['lille','reims','lyon']},
{slug:'lyon',name:'Lyon',region:'Rhône · Auvergne-Rhône-Alpes',landmark:'La Saône, le Vieux Lyon et Fourvière',near:['grenoble','saint-etienne','dijon']},
{slug:'marseille',name:'Marseille',region:'Bouches-du-Rhône · Provence-Alpes-Côte d’Azur',landmark:'Le Vieux-Port et Notre-Dame de la Garde',near:['toulon','nice','montpellier']},
{slug:'toulouse',name:'Toulouse',region:'Haute-Garonne · Occitanie',landmark:'La place du Capitole',near:['bordeaux','montpellier','nimes']},
{slug:'nantes',name:'Nantes',region:'Loire-Atlantique · Pays de la Loire',landmark:'Le château des ducs de Bretagne',near:['rennes','angers','bordeaux']},
{slug:'lille',name:'Lille',region:'Nord · Hauts-de-France',landmark:'La Grand-Place et la Vieille Bourse',near:['paris','reims','le-havre']},
{slug:'strasbourg',name:'Strasbourg',region:'Bas-Rhin · Grand Est',landmark:'Les canaux de la Petite France',near:['reims','dijon','paris']},
{slug:'nice',name:'Nice',region:'Alpes-Maritimes · Provence-Alpes-Côte d’Azur',landmark:'La promenade des Anglais et la baie des Anges',near:['toulon','marseille','montpellier']},
{slug:'rennes',name:'Rennes',region:'Ille-et-Vilaine · Bretagne',landmark:'La place des Lices',near:['nantes','angers','le-havre']},
{slug:'montpellier',name:'Montpellier',region:'Hérault · Occitanie',landmark:'La place de la Comédie',near:['nimes','toulouse','marseille']},
{slug:'grenoble',name:'Grenoble',region:'Isère · Auvergne-Rhône-Alpes',landmark:'Les quais de l’Isère et la Bastille',near:['lyon','saint-etienne','dijon']},
{slug:'dijon',name:'Dijon',region:'Côte-d’Or · Bourgogne-Franche-Comté',landmark:'La place de la Libération et le palais des ducs',near:['lyon','reims','strasbourg']},
{slug:'reims',name:'Reims',region:'Marne · Grand Est',landmark:'La cathédrale Notre-Dame de Reims',near:['paris','lille','strasbourg']},
{slug:'angers',name:'Angers',region:'Maine-et-Loire · Pays de la Loire',landmark:'Le château d’Angers',near:['nantes','rennes','paris']},
{slug:'le-havre',name:'Le Havre',region:'Seine-Maritime · Normandie',landmark:'Le Volcan',near:['paris','rennes','lille']},
{slug:'saint-etienne',name:'Saint-Étienne',region:'Loire · Auvergne-Rhône-Alpes',landmark:'La Cité du design et sa tour observatoire',near:['lyon','grenoble','dijon']},
{slug:'toulon',name:'Toulon',region:'Var · Provence-Alpes-Côte d’Azur',landmark:'Le port et le mont Faron',near:['marseille','nice','nimes']},
{slug:'nimes',name:'Nîmes',region:'Gard · Occitanie',landmark:'Les arènes de Nîmes',near:['montpellier','marseille','toulouse']}
];
export function cityLocation(d:CityStory){return d.slug==='le-havre'?'au Havre':`à ${d.name}`}
export function cityFaq(d:CityStory){return [
{q:`Comment choisir une agence IA ${cityLocation(d)} ?`,a:'Commencez par vérifier sa capacité à comprendre votre fonctionnement, à définir un périmètre testable et à former vos collaborateurs. Althoce travaille comme un cabinet : diagnostic, conception sur mesure, transmission et suivi sont reliés dans une même démarche.'},
{q:`Althoce dispose-t-il d’un bureau ${cityLocation(d)} ?`,a:d.slug==='bordeaux'?'Althoce est ancré à Bordeaux et accompagne les entreprises sur l’ensemble du territoire français. Les modalités des échanges et des ateliers sont définies avec vous selon les besoins de la mission.':`Althoce est basé à Bordeaux et accompagne les entreprises ${cityLocation(d)} comme partout en France. Cette page présente notre zone d’accompagnement, pas une agence physique locale. Les échanges à distance et les éventuels ateliers sur site se définissent lors du cadrage.`},
{q:'Accompagnez-vous les professions réglementées ?',a:'Oui, ainsi que les entreprises ayant de fortes exigences de confidentialité et de maîtrise des usages. Les données autorisées, le secret professionnel lorsqu’il s’applique, les accès et les validations humaines sont pris en compte au cadrage, avec vos responsables.'},
{q:'Les agents IA sont-ils déjà prêts à l’emploi ?',a:'Les usages présentés sont des exemples. Nous concevons les agents IA et les automatisations à partir de vos outils, de vos données et de vos règles. Un premier périmètre est testé avec votre équipe avant d’être étendu.'},
{q:`Proposez-vous des formations IA pour les équipes ${cityLocation(d)} ?`,a:'Oui. Les formations IA métier et métier personnalisée durent à partir de 7 heures, soit une journée. La Formation IA Dirigeant & Associés propose une journée de 7 heures pour 1 à 5 décideurs, avec préparation de 45 minutes et suivi à J+30. Le Coaching IA Solo accompagne les indépendants en 4h30 en visio. Le choix dépend de vos objectifs, et une formation ne nécessite pas d’audit préalable.'},
{q:'Comment démarrer et prévoir le suivi ?',a:'Le premier échange de 30 minutes est offert. Un Atelier Priorités IA peut clarifier les pistes, ou un diagnostic approfondir les usages et la faisabilité. Après une intégration, les correctifs initiaux du périmètre convenu sont couverts pendant 30 jours, avec un bilan à J+30. La maintenance durable se définit séparément.'}
]}
