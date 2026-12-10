// Set a library of residues useful for topology handling
// Residue names are the same used in the workflow (mddb_workflow/utils/constants.py)

// SIRAH coarse grained force field residue names (SIRAH 2.4, March 2026)
// Names were mined on 2026-12-10 from the SIRAH residue libraries (.lib) and CGCONV maps shipped in AmberTools 26 (dat/SIRAH)
// The documentation (https://sirahff.github.io/documentation/FAQ.html) has no full list of residue names
// Some SIRAH residues are left out on purpose:
// - Free nucleotides (ATX, ADX, AMX, GTX, GDX, GMX, CMX for ATP, ADP, AMP, GTP, GDP, cGMP and cAMP) are not nucleic acids
// - Glycans (Af0, AM0, BL0, BM0, BY0...) since there is no list of carbohydrate names yet
//   Note that AMX is both a glycan and AMP
// Amino acid names are a prefix plus a code: 's' (in the chain), 'n' (N-terminal), 'c' (C-terminal),
// 'a' (acetylated N-terminal) and 'm' (amidated C-terminal)
// Codes are the one letter code with some variants: Dh and Eh (neutral ASP and GLU), X (CYS in a disulfide bond),
// Z (CYS thiolate), Hd, He and Hp (HIS protonation states), and post-translational modifications:
// Cp (palmitoylated CYS), Ka (acetylated LYS), Km (methylated LYS), Mo (oxidized MET),
// Sp, Tp and Yp (phosphorylated SER, THR and TYR) and Yo (oxidized TYR)
const SIRAH_PROTEIN_RESIDUE_PREFIXES = ['s', 'n', 'c', 'a', 'm'];
const SIRAH_PROTEIN_RESIDUE_CODE_LETTERS = {
    'A': 'A', 'R': 'R', 'N': 'N', 'D': 'D', 'Dh': 'D', 'C': 'C', 'X': 'C', 'Z': 'C', 'Cp': 'C',
    'Q': 'Q', 'E': 'E', 'Eh': 'E', 'G': 'G', 'Hd': 'H', 'He': 'H', 'Hp': 'H', 'I': 'I', 'L': 'L',
    'K': 'K', 'Ka': 'K', 'Km': 'K', 'M': 'M', 'Mo': 'M', 'F': 'F', 'P': 'P', 'S': 'S', 'Sp': 'S',
    'T': 'T', 'Tp': 'T', 'W': 'W', 'Y': 'Y', 'Yp': 'Y', 'Yo': 'Y', 'V': 'V',
};
const SIRAH_PROTEIN_RESIDUE_NAME_LETTERS = Object.fromEntries(
    SIRAH_PROTEIN_RESIDUE_PREFIXES.flatMap(prefix => Object.entries(SIRAH_PROTEIN_RESIDUE_CODE_LETTERS)
        .map(([code, letter]) => [prefix + code, letter]))
);
// DNA names are the base plus X (or W in the ccdna library), and 3 or 5 for terminal residues
// Note that SIRAH has no RNA
const SIRAH_DNA_RESIDUE_NAME_LETTERS = {
    'DAX': 'A', 'AX3': 'A', 'AX5': 'A', 'AW3': 'A', 'AW5': 'A',
    'DTX': 'T', 'TX3': 'T', 'TX5': 'T', 'TW3': 'T', 'TW5': 'T',
    'DGX': 'G', 'GX3': 'G', 'GX5': 'G', 'GW3': 'G', 'GW5': 'G',
    'DCX': 'C', 'CX3': 'C', 'CX5': 'C', 'CW3': 'C', 'CW5': 'C',
};
// Whole lipids (fatty lipids, sphingomyelins and ceramides)
// Lipids split in head and tail residues (xPC, xPE, xPS, xPA, xMY, xOL) are not included,
// since every piece would be counted as a whole lipid
const SIRAH_FATTY_RESIDUE_NAMES = new Set([ 'CMM', 'CPP', 'CPO', 'EPO', 'SPO', 'GPO', 'CSL', 'CZP', 'CZS', 'HZS' ]);
// Cholesterol
const SIRAH_STEROID_RESIDUE_NAMES = new Set([ 'KK' ]);
// WT4 is the coarse grained water and WLS the supra coarse grained solvent
const SIRAH_SOLVENT_RESIDUE_NAMES = new Set([ 'WT4', 'WLS' ]);
// Ions are single bead residues with the same residue and bead name
// Counter ion names are upper case, as they are compared after setting all letters upper
const SIRAH_COUNTER_CATION_ATOM_NAMES = new Set([ 'KW', 'NAW' ]);
const SIRAH_COUNTER_ANION_ATOM_NAMES = new Set([ 'CLW' ]);
const SIRAH_ION_RESIDUE_NAMES = new Set([ 'KW', 'NaW', 'ClW', 'CaX', 'MgX', 'ZnX' ]);


// Amino acids
const PROTEIN_RESIDUE_NAME_LETTERS = {
    'ALA':'A',
    'ALAN':'A',
    'ALAC':'A',
    'ARG':'R',
    'ARGN':'R',
    'ARGC':'R',
    'ASN':'N',
    'ASNN':'N',
    'ASNC':'N',
    'ASP':'D',
    'ASPN':'D',
    'ASPC':'D',
    'CYS':'C',
    'CYSN':'C',
    'CYSC':'C',
    'CYH':'C',
    'CSH':'C',
    'CSS':'C',
    'CYX':'C',
    'CYP':'C',
    'GLN':'Q',
    'GLNN':'Q',
    'GLNC':'Q',
    'GLU':'E',
    'GLUN':'E',
    'GLUC':'E',
    'GLUP':'E',
    'GLY':'G',
    'GLYN':'G',
    'GLYC':'G',
    'HIS':'H',
    'HISN':'H',
    'HISC':'H',
    'HID':'H',
    'HIE':'H',
    'HIP':'H',
    'HSD':'H',
    'HSE':'H',
    'ILE':'I',
    'ILEN':'I',
    'ILEC':'I',
    'ILU':'I',
    'LEU':'L',
    'LEUN':'L',
    'LEUC':'L',
    'LYS':'K',
    'LYSN':'K',
    'LYSC':'K',
    'MET':'M',
    'METN':'M',
    'METC':'M',
    'PHE':'F',
    'PHEN':'F',
    'PHEC':'F',
    'PRO':'P',
    'PRON':'P',
    'PROC':'P',
    'PRØ':'P',
    'PR0':'P',
    'PRZ':'P',
    'SER':'S',
    'SERN':'S',
    'SERC':'S',
    'THR':'T',
    'THRN':'T',
    'THRC':'T',
    'TRP':'W',
    'TRPN':'W',
    'TRPC':'W',
    'TRY':'W',
    'TYR':'Y',
    'TYRN':'Y',
    'TYRC':'Y',
    'VAL':'V',
    'VALN':'V',
    'VALC':'V',
    ...SIRAH_PROTEIN_RESIDUE_NAME_LETTERS,
};

// Amino acid letters
const PROTEIN_LETTER_RESIDUE_NAMES = {
    'A': 'ALA',
    'R': 'ARG',
    'N': 'ASN',
    'D': 'ASP',
    'C': 'CYS',
    'Q': 'GLN',
    'E': 'GLU',
    'G': 'GLY',
    'H': 'HIS',
    'I': 'ILE',
    'L': 'LEU',
    'K': 'LYS',
    'M': 'MET',
    'F': 'PHE',
    'P': 'PRO',
    'S': 'SER',
    'T': 'THR',
    'W': 'TRP',
    'Y': 'TYR',
    'V': 'VAL',
    'X': null,
};
// Nucleotides
const DNA_RESIDUE_NAME_LETTERS = {
    'DA': 'A',
    'T': 'T',
    'T3': 'T',
    'T5': 'T',
    'DT': 'T',
    'DC': 'C',
    'DG': 'G',
    'DA3': 'A',
    'DA5': 'A',
    'DT3': 'T',
    'DT5': 'T',
    'DC3': 'C',
    'DC5': 'C',
    'DG3': 'G',
    'DG5': 'G',
    'THY': 'T',
    // Residue names from Amber
    'D3A': 'A',
    'D3AE': 'A',
    'D3C': 'C',
    'D3CE': 'C',
    'D3G': 'G',
    'D3GE': 'G',
    'D3T': 'T',
    'D3TE': 'T',
    'D5A': 'A',
    'D5AE': 'A',
    'D5C': 'C',
    'D5CE': 'C',
    'D5G': 'G',
    'D5GE': 'G',
    'D5T': 'T',
    'D5TE': 'T',
    'DAE': 'A',
    'DAP': 'A',
    'DCE': 'C',
    'DCP': 'C',
    'DGD': 'G',
    'DGE': 'G',
    'DTD': 'T',
    'DTE': 'T',
    ...SIRAH_DNA_RESIDUE_NAME_LETTERS,
};
const RNA_RESIDUE_NAME_LETTERS = {
    'RA': 'A',
    'U': 'U',
    'U3': 'U',
    'U5': 'U',
    'RU': 'U',
    'RC': 'C',
    'RG': 'G',
    'RA3': 'A',
    'RA5': 'A',
    'RU3': 'U',
    'RU5': 'U',
    'RC3': 'C',
    'RC5': 'C',
    'RG3': 'G',
    'RG5': 'G',
    'URA': 'U',
    // Residue names from Amber
    'U3D': 'U',
    'U3E': 'U',
    'U5D': 'U',
    'U5E': 'U',
    'UD': 'U',
    'UE': 'U',
};
const NUCLEIC_RESIDUE_NAME_LETTERS = {
    ...DNA_RESIDUE_NAME_LETTERS,
    ...RNA_RESIDUE_NAME_LETTERS,
    'A': 'A',
    'A3': 'A',
    'A5': 'A',
    'C': 'C',
    'C3': 'C',
    'C5': 'C',
    'G': 'G',
    'G3': 'G',
    'G5': 'G',
    'ADE': 'A',
    'CYT': 'C',
    'GUA': 'G',
    // Residue names from Amber
    'A3E': 'A',
    'A3P': 'A',
    'A5E': 'A',
    'A5P': 'A',
    'AE': 'A',
    'AP': 'A',
    'C3E': 'C',
    'C3P': 'C',
    'C5E': 'C',
    'C5P': 'C',
    'CE': 'C',
    'CP': 'C',
    'G3D': 'G',
    'G3E': 'G',
    'G5D': 'G',
    'G5E': 'G',
    'GD': 'G',
    'GE': 'G',
};
// All of them together
const RESIDUE_NAME_LETTERS = {
    ...PROTEIN_RESIDUE_NAME_LETTERS,
    ...NUCLEIC_RESIDUE_NAME_LETTERS
};

// Lipid common residue names
// https://github.com/molstar/molstar/blob/master/src/mol-model/structure/model/types/lipids.ts
// Source: https://github.com/NMRLipids/Databank/blob/main/Scripts/DatabankLib/settings/molecules.py#L10
// Meanings: https://github.com/NMRLipids/Databank/blob/48fdf2c4149d0db8900ce08b0e74dc1836dcfab3/Scripts/BuildDatabank/docs/source/moleculesAndMapping.md?plain=1#L50
const FATTY_RESIDUE_NAMES = new Set([
    'ANE5', 'APC', 'BNSM', 'BOG', 'CER', 'CER180', 'CER1', 'CER2', 'CPC', 'DAPA', 'DAPC', 'DAPE',
    'DAPG', 'DAPS', 'DBPA', 'DBPC', 'DBPE', 'DBPG', 'DBPS', 'DBSM', 'DDOPC',
    'DEPC', 'DFPA', 'DFPC', 'DFPE', 'DFPG', 'DFPS', 'DGPA', 'DGPC', 'DGPE',
    'DGPG', 'DGPS', 'DHMDMAB', 'DIPA', 'DIPC', 'DIPE', 'DIPG', 'DIPS', 'DLIPC',
    'DLPA', 'DLPC', 'DLPE', 'DLPG', 'DLPS', 'DMPC', 'DMTAP', 'DNPA', 'DNPC',
    'DNPE', 'DNPG', 'DNPS', 'DOG', 'DOPA', 'DOPC', 'DOPE', 'DOPG', 'DOPS',
    'DPCE', 'DPP', 'DPPA', 'DPPC', 'DPPE', 'DPPG', 'DPPGK', 'DPPI', 'DPPS',
    'DPSM', 'DRPA', 'DRPC', 'DRPE', 'DRPG', 'DRPS', 'DSPC', 'DTPA', 'DTPC',
    'DTPE', 'DTPG', 'DTPS', 'DUPE', 'DUPS', 'DVPA', 'DVPC', 'DVPE', 'DVPG',
    'DVPS', 'DXCE', 'DXPA', 'DXPC', 'DXPE', 'DXPG', 'DXPS', 'DXSM', 'DYPA',
    'DYPC', 'DYPE', 'DYPG', 'DYPS', 'GB3', 'GM1', 'IPC', 'LPC', 'LLPE', 'LPPA', 'LPPC',
    'LPPE', 'LPPG', 'LPPS', 'NSM', 'OPC', 'PADG', 'PAPA', 'PAPC', 'PAPE', 'PAPG',
    'PAPI', 'PAPS', 'PAzePCdeprot', 'PAzePCprot', 'PEPC', 'PGPA', 'PGPC',
    'PGPE', 'PGPG', 'PGPS', 'PGSM', 'PIDG', 'PIPA', 'PIPC', 'PIPE', 'PIPG',
    'PIPI', 'PIPS', 'PLPS', 'PNCE', 'PNSM', 'PODG', 'POP', 'POPA', 'POPC', 'POPE',
    'POPG', 'POPI', 'POPS', 'POSM', 'PPC', 'PQPE', 'PQPS', 'PRPA', 'PRPC',
    'PRPE', 'PRPG', 'PRPS', 'PUDG', 'PUPA', 'PUPC', 'PUPE', 'PUPI', 'PUPS',
    'PVDG', 'PVP', 'PVPI', 'PVSM', 'PYPC', 'SAPI', 'SAPI24', 'SAPI25', 'SDG',
    'SDPE', 'SLPI', 'SLiPC', 'SM16', 'SM18', 'SOPC', 'SSM', 'TLCL_0H', 'TMCL', 'TOCL',
    'TPC', 'UPC', 'VPC', 'XNCE', 'XNSM',
    // Martini 3 lipids of the LNP-endosome systems
    'SAPC', 'SDPC', 'PLPC', 'PLPE', 'PDPE', 'SAPE', 'SDPI', 'XSM', 'OSM',
    // Ionizable lipid DLin-MC3-DMA, neutral and protonated
    'MC3', 'MC3H',
    ...SIRAH_FATTY_RESIDUE_NAMES]);
const STEROID_RESIDUE_NAMES = new Set([ "CHL", "CHL1", "CHOL", "DCHOL", ...SIRAH_STEROID_RESIDUE_NAMES ]);

// Set typical residue names to guess what residues are
const STANDARD_SOLVENT_RESIDUE_NAMES = new Set([ 'SOL', 'WAT', 'HOH', 'TIP', 'TP3', 'SWM4', 'W', ...SIRAH_SOLVENT_RESIDUE_NAMES ]);
// WARNING: Note that standard names also include + and - symbols
// Use functions such as Structure.select_counter_ions instead of checking if the set includes a name
const STANDARD_COUNTER_CATION_ATOM_NAMES = new Set([ 'K', 'NA', 'SOD', 'POT', ...SIRAH_COUNTER_CATION_ATOM_NAMES ]);
const STANDARD_COUNTER_ANION_ATOM_NAMES = new Set([ 'CL', 'CLA', ...SIRAH_COUNTER_ANION_ATOM_NAMES ]);
const STANDARD_COUNTER_ION_ATOM_NAMES = STANDARD_COUNTER_CATION_ATOM_NAMES.union(STANDARD_COUNTER_ANION_ATOM_NAMES);
// Note that dummy atom names are regular expression patterns which must match the whole atom name, so 'DM.*' matches DM1, DM2...
// WARNING: 'DM*' would match any name starting with D (e.g. the D2A beads of Martini unsaturated tails)
const STANDARD_DUMMY_ATOM_NAMES = new Set([ 'MW', 'LP1', 'DM.*', 'EPW' ]);
const DUMMY_ATOM_ELEMENT = 'Dm';
const CG_ATOM_ELEMENT = 'Cg';

module.exports = {
    SIRAH_PROTEIN_RESIDUE_NAME_LETTERS,
    SIRAH_DNA_RESIDUE_NAME_LETTERS,
    SIRAH_FATTY_RESIDUE_NAMES,
    SIRAH_STEROID_RESIDUE_NAMES,
    SIRAH_SOLVENT_RESIDUE_NAMES,
    SIRAH_COUNTER_CATION_ATOM_NAMES,
    SIRAH_COUNTER_ANION_ATOM_NAMES,
    SIRAH_ION_RESIDUE_NAMES,
    PROTEIN_RESIDUE_NAME_LETTERS,
    PROTEIN_LETTER_RESIDUE_NAMES,
    DNA_RESIDUE_NAME_LETTERS,
    RNA_RESIDUE_NAME_LETTERS,
    NUCLEIC_RESIDUE_NAME_LETTERS,
    RESIDUE_NAME_LETTERS,
    FATTY_RESIDUE_NAMES,
    STEROID_RESIDUE_NAMES,
    STANDARD_SOLVENT_RESIDUE_NAMES,
    STANDARD_COUNTER_CATION_ATOM_NAMES,
    STANDARD_COUNTER_ANION_ATOM_NAMES,
    STANDARD_COUNTER_ION_ATOM_NAMES,
    STANDARD_DUMMY_ATOM_NAMES,
    DUMMY_ATOM_ELEMENT,
    CG_ATOM_ELEMENT,
};