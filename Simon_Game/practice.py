l=[]
for i in range(4):
    print("Enter the data of",i+1,"week")
    for j in range(7):
        t=int(input("Enter day sales:"))
        l.append(t)
ctr=0  
maxa=0 
maxm=0    
avg=0 
for i in range(4):
    max=0
    min=l[ctr]
    avg=0
    print("Sales of",i+1,"week is:")
    for j in range(7):
        if(l[ctr]>max):
            max=l[ctr]
        if(l[ctr]<min):
            min=l[ctr]
        if(l[ctr]>maxa):
            maxa=l[ctr]
            maxm=i+1
        avg+=l[ctr]    
            
        print(l[ctr],end=" ")        
        ctr+=1        
    print("")    
    print("Max in",i+1,"week is",max)    
    print("Min in",i+1,"week is",min)   
    print("Avg in",i+1,"week is",avg/7)
print("Max sales in a month is",maxa,"in",maxm,"week")         