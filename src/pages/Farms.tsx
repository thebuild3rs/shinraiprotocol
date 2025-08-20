import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sprout, TrendingUp, Users, DollarSign, Plus } from "lucide-react";

const Farms = () => {
  const farms = [
    {
      pair: "KAIA/USDC",
      apy: "45.2%",
      tvl: "$25M",
      earned: "0.00",
      staked: "0.00",
      multiplier: "2x",
      risk: "Low"
    },
    {
      pair: "stKAIA/KAIA",
      apy: "38.5%",
      tvl: "$18M",
      earned: "0.00",
      staked: "0.00",
      multiplier: "1.5x",
      risk: "Low"
    },
    {
      pair: "ETH/USDC",
      apy: "28.7%",
      tvl: "$32M",
      earned: "0.00",
      staked: "0.00",
      multiplier: "1x",
      risk: "Medium"
    },
    {
      pair: "KAIA/ETH",
      apy: "52.1%",
      tvl: "$12M",
      earned: "0.00",
      staked: "0.00",
      multiplier: "3x",
      risk: "High"
    }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "Low": return "bg-green-500/10 text-green-500 border-green-500/20";
      case "Medium": return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "High": return "bg-red-500/10 text-red-500 border-red-500/20";
      default: return "bg-gray-500/10 text-gray-500 border-gray-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="container mx-auto px-4 lg:px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-2 mb-6">
              <Sprout className="h-4 w-4 text-primary" />
              <span className="text-sm text-primary font-medium">Yield Farming</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Liquidity Farms
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Provide liquidity to earn trading fees plus additional KAIA rewards across multiple risk levels.
            </p>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <DollarSign className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">$680M</p>
                  <p className="text-sm text-muted-foreground">Total TVL</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">45%</p>
                  <p className="text-sm text-muted-foreground">Max APY</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">8,234</p>
                  <p className="text-sm text-muted-foreground">Active Farmers</p>
                </div>
              </div>
            </Card>
            
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border/50">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-primary/10">
                  <Sprout className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">24</p>
                  <p className="text-sm text-muted-foreground">Active Farms</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Farms List */}
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-foreground">Available Farms</h2>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Create Farm
              </Button>
            </div>

            <div className="grid gap-6">
              {farms.map((farm, index) => (
                <Card key={index} className="p-6 bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/70 transition-all duration-300">
                  <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center">
                    {/* Farm Info */}
                    <div className="md:col-span-2">
                      <div className="flex items-center space-x-3">
                        <div className="flex -space-x-2">
                          <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background flex items-center justify-center">
                            <span className="text-xs font-bold">{farm.pair.split('/')[0].charAt(0)}</span>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-secondary/20 border-2 border-background flex items-center justify-center">
                            <span className="text-xs font-bold">{farm.pair.split('/')[1].charAt(0)}</span>
                          </div>
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{farm.pair}</h3>
                          <div className="flex items-center space-x-2">
                            <Badge variant="outline" className={getRiskColor(farm.risk)}>
                              {farm.risk} Risk
                            </Badge>
                            <Badge variant="outline" className="border-primary/20 text-primary">
                              {farm.multiplier}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* APY */}
                    <div className="text-center">
                      <p className="text-2xl font-bold text-primary">{farm.apy}</p>
                      <p className="text-sm text-muted-foreground">APY</p>
                    </div>

                    {/* TVL */}
                    <div className="text-center">
                      <p className="text-lg font-bold text-foreground">{farm.tvl}</p>
                      <p className="text-sm text-muted-foreground">TVL</p>
                    </div>

                    {/* User Stats */}
                    <div className="text-center">
                      <p className="text-lg font-bold text-foreground">{farm.earned}</p>
                      <p className="text-sm text-muted-foreground">KAIA Earned</p>
                      <p className="text-sm text-muted-foreground mt-1">Staked: {farm.staked}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button size="sm" className="flex-1">
                        Stake
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        Harvest
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Info Section */}
          <Card className="mt-12 p-6 bg-card/50 backdrop-blur-sm border border-border/50">
            <h3 className="text-lg font-bold text-foreground mb-4">How Yield Farming Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-muted-foreground">
              <div>
                <h4 className="font-medium text-foreground mb-2">1. Provide Liquidity</h4>
                <p>Add equal values of two tokens to a liquidity pool to receive LP tokens.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">2. Stake LP Tokens</h4>
                <p>Stake your LP tokens in farms to start earning KAIA rewards and trading fees.</p>
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-2">3. Earn Rewards</h4>
                <p>Harvest your accumulated rewards regularly or compound them for higher yields.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Farms;