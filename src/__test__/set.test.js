import Team from "../set";

const team = new Team();

test('the first addition', ()=>{
    const team = new Team();
    team.add('Kaeya')
    expect(team.toArray()).toEqual(['Kaeya'])
});

test('re-feeding', ()=>{
    const team = new Team();
    team.add('Kaeya');
    expect(()=>team.add('Kaeya')).toThrow();
});

test('team is completely', ()=>{
    const team = new Team();
    team.addAll('Kaeya','Xingqiu','Zhongli')
    expect(team.toArray()).toEqual(['Kaeya','Xingqiu','Zhongli'])
});

test('repeat command', ()=>{
    const team = new Team();
    expect(()=>team.addAll('Kaeya','Xingqiu','Zhongli','Kaeya')).toThrow();
});