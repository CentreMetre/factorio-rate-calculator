inputs/requirements should be ceiling and outputs should be floored. can you write some sort of m 

# Rounding
Rounding inputs to machines ("item requirements") should be ceiling when rounding so that for items it never understates what is needed, and for machines it should ceiling since you cant build 0.4 of a machine
For machines, ceiling should be used since you can't build 0.4 of a machine. (But this might not be fully correct)
Rounding output rates from machines should be floored so that it never overstates what its producing.


Quick Rules:
Inputs should overstate requirements (ceiling)
Outputs should understate outputs (floor)

I think the best way to go about this for now is no option to pick decimal places.