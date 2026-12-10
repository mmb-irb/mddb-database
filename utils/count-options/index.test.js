const countOptions = require('.');

// Two projects, one of them with an interaction and a protein reference
const projects = [
    { _id: 'p1', metadata: { TYPE: 'trajectory', REFERENCES: ['P0DTC2'],
        INTERACTIONS: [{ name: 'RBD-ACE2', type: 'protein-protein' }] } },
    { _id: 'p2', metadata: { TYPE: 'ensemble', REFERENCES: [], INTERACTIONS: [] } },
];
const proteins = [{ uniprot: 'P0DTC2', name: 'Spike glycoprotein', domains: [{ name: 'RBD', selection: '319-541' }] }];
// Every find answers all the documents, since the counting is what is tested
const cursor = documents => ({ toArray: async () => documents });
const database = {
    REFERENCES: { proteins: { collectionName: 'uniprot_refs', idField: 'uniprot', projectIdsField: 'metadata.REFERENCES' } },
    projects: { find: async () => cursor(projects) },
    uniprot_refs: { find: async () => cursor(proteins) },
};
const count = fields => countOptions(database, {}, fields, false, false);

describe('countOptions', () => {
    test('counts the projects with each value of a field', async () => {
        expect(await count(['metadata.TYPE', 'metadata.INTERACTIONS.type', 'references.proteins.name'])).toEqual({
            'metadata.TYPE': { trajectory: 1, ensemble: 1 },
            'metadata.INTERACTIONS.type': { 'protein-protein': 1 },
            'references.proteins.name': { 'spike glycoprotein': 1 },
        });
    });

    // Objects can not be told apart as values, so one of their fields is to be counted instead
    test('refuses to count objects, naming their fields', async () => {
        expect(await count(['metadata.INTERACTIONS'])).toEqual({ code: '400', error: 'metadata.INTERACTIONS holds ' +
            'objects, so count one of their fields instead: metadata.INTERACTIONS.name, metadata.INTERACTIONS.type' });
        expect(await count(['references.proteins.domains'])).toEqual({ code: '400', error: 'references.proteins.domains ' +
            'holds objects, so count one of their fields instead: references.proteins.domains.name, ' +
            'references.proteins.domains.selection' });
    });
});

describe('countOptions with saved counts and references', () => {
    test('answers from the saved counts alone when they have every field', async () => {
        const savedDatabase = {
            ...database,
            counters: { findOne: async () => ({ fields: { 'metadata/TYPE': { trajectory: [1, 3], ensemble: [1, 2] } } }) },
            projects: { find: jest.fn(async () => cursor(projects)) },
        };
        expect(await countOptions(savedDatabase, {}, ['metadata.TYPE'], true, true)).toEqual({
            'metadata.TYPE': { trajectory: [1, 3], ensemble: [1, 2] },
        });
        expect(savedDatabase.projects.find).not.toHaveBeenCalled();
    });

    // Two PDB references share a method, and one project has both
    const pdbProjects = [
        { _id: 'p1', mdcount: 2, metadata: { PDBIDS: ['1ABC', '2DEF'] } },
        { _id: 'p2', mdcount: 3, metadata: { PDBIDS: ['2DEF'] } },
        { _id: 'p3', mdcount: 4, metadata: { PDBIDS: [] } },
    ];
    const pdbs = [{ id: '1ABC', method: 'X-RAY DIFFRACTION' }, { id: '2DEF', method: 'X-RAY DIFFRACTION' }];
    const pdbDatabase = () => ({
        REFERENCES: { pdbs: { collectionName: 'pdb_refs', idField: 'id', projectIdsField: 'metadata.PDBIDS' } },
        projects: { find: async () => cursor(pdbProjects) },
        pdb_refs: { find: jest.fn(async () => cursor(pdbs)) },
    });

    test('counts every project once for a value shared by several references', async () => {
        expect(await countOptions(pdbDatabase(), {}, ['references.pdbs.method'], true, false)).toEqual({
            'references.pdbs.method': { 'x-ray diffraction': [2, 5] },
        });
    });

    test('asks only for the references of the counted projects', async () => {
        const db = pdbDatabase();
        await countOptions(db, {}, ['references.pdbs.method'], false, false);
        const [ referencesQuery ] = db.pdb_refs.find.mock.calls[0];
        expect(referencesQuery.id.$in.sort()).toEqual(['1ABC', '2DEF']);
    });
});
